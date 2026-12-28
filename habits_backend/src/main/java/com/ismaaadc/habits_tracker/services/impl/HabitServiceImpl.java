package com.ismaaadc.habits_tracker.services.impl;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.ismaaadc.habits_tracker.exceptions.ResourceNotFoundException;
import com.ismaaadc.habits_tracker.models.dto.HabitRequest;
import com.ismaaadc.habits_tracker.models.dto.HabitResponse;
import com.ismaaadc.habits_tracker.models.entity.Completion;
import com.ismaaadc.habits_tracker.models.entity.CompletionId;
import com.ismaaadc.habits_tracker.models.entity.Habit;
import com.ismaaadc.habits_tracker.repository.CompletionRepository;
import com.ismaaadc.habits_tracker.repository.HabitRepository;
import com.ismaaadc.habits_tracker.services.HabitService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class HabitServiceImpl implements HabitService{

    private final HabitRepository habitRepository;
    private final CompletionRepository completionRepository;

    @Override
    public List<HabitResponse> findAll() {
        
        List<Habit> habits = habitRepository.findAll().stream()
                .sorted((a, b) -> a.getCreatedAt().compareTo(b.getCreatedAt()))
                .toList();

        if (habits.isEmpty()) {
            log.debug("[findAll] Empty list of habits");
            return List.of();
        }

        log.debug("[findAll] Already {} records found", habits.size());

        List<UUID> ids = habits.stream().map(Habit::getId).toList();
        Map<UUID, List<LocalDate>> daysByHabit = completionRepository.findByHabitIds(ids).stream()
                .collect(Collectors.groupingBy(
                        Completion::getHabitId,
                        Collectors.mapping(Completion::getDay, Collectors.toList())));
        
        return habits.stream()
                .map(h -> HabitResponse.from(h, daysByHabit.getOrDefault(h.getId(), List.of())))
                .toList();
    }

    @Override
    public HabitResponse findById(UUID id) {

        Habit habit = habitRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Hábito no encontrado"));

        log.debug("[findById] Habit returned!");

        Map<UUID, List<LocalDate>> daysByHabit = completionRepository.findByHabitId(id).stream()
                .collect(Collectors.groupingBy(
                        Completion::getHabitId,
                        Collectors.mapping(Completion::getDay, Collectors.toList())));

        return HabitResponse.from(habit, daysByHabit.getOrDefault(habit.getId(), List.of()));
    }

    @Override
    @Transactional
    public HabitResponse save(UUID id, HabitRequest request) {
        String name = request.name().trim();
        String description = blankToNull(request.description());

        if (id == null) {
            log.debug("[save] Creating new habit!");
            Habit created = new Habit(name, description, request.icon(), request.color());
            Habit saved = habitRepository.save(created);
            log.debug("[save] Habit created!");
            return HabitResponse.from(saved, List.of());
        }

        Habit searched = habitRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hábito no encontrado"));
            searched.setName(name);
            searched.setDescription(description);
            searched.setIcon(request.icon());
            searched.setColor(request.color());
        log.debug("[save] Habit modified!");    
        List<LocalDate> days = completionRepository.findByHabitIds(List.of(id)).stream()
            .map(Completion::getDay)
            .toList();

        return HabitResponse.from(searched, days);
    }

    @Override
    @Transactional
    public void delete(UUID id) {
        Habit habit = habitRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Hábito no encontrado"));
        habitRepository.delete(habit);
        log.debug("[delete] Habit deleted!");
    }

    @Override
    @Transactional
    public void markDay(UUID habitId, LocalDate day) {
        Habit habit = habitRepository.findById(habitId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Hábito no encontrado"));

        CompletionId id = new CompletionId(habitId, day);
        if (!completionRepository.existsById(id)) {
            log.debug("[markDay] Habit marked day!");
            completionRepository.save(new Completion(habit, day));
        }
    }

    @Override
    @Transactional
    public void unmarkDay(UUID habitId, LocalDate day) {
        completionRepository.deleteById(new CompletionId(habitId, day));
         log.debug("[markDay] Habit unmarked day!");
    }

    private static String blankToNull(String value) {
        return (value == null || value.isBlank()) ? null : value.trim();
    }
    
}
