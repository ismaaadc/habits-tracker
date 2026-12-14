package com.ismaaadc.habits_tracker.services;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import com.ismaaadc.habits_tracker.models.dto.HabitRequest;
import com.ismaaadc.habits_tracker.models.dto.HabitResponse;

public interface HabitService {
    public List<HabitResponse> findAll();
    public HabitResponse findById(UUID id);
    public HabitResponse save(UUID id, HabitRequest request);
    public void delete(UUID id);
    public void markDay(UUID habitId, LocalDate day);
    public void unmarkDay(UUID habitId, LocalDate day);
}
