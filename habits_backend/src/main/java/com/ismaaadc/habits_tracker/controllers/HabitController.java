package com.ismaaadc.habits_tracker.controllers;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.ismaaadc.habits_tracker.models.dto.HabitRequest;
import com.ismaaadc.habits_tracker.models.dto.HabitResponse;
import com.ismaaadc.habits_tracker.models.dto.ResponseDto;
import com.ismaaadc.habits_tracker.services.HabitService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;


@RestController
@RequestMapping("/api/habits")
@RequiredArgsConstructor
public class HabitController {

    private final HabitService habitService;

    @GetMapping
    public ResponseEntity<ResponseDto<List<HabitResponse> >>findAll() {
        return ResponseEntity.ok(ResponseDto.success(habitService.findAll()));
    }

    @PostMapping()
    public ResponseEntity<ResponseDto<HabitResponse>> save(@Valid @RequestBody HabitRequest request) {
        return ResponseEntity.ok(ResponseDto.success(habitService.save(null, request)));
    }
    

    @PutMapping("/{id}")
    public ResponseEntity<ResponseDto<HabitResponse>> update(@PathVariable UUID id, @Valid @RequestBody HabitRequest request) {
        return ResponseEntity.ok(ResponseDto.success(habitService.save(id, request)));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable UUID id) {
        habitService.delete(id);
    }

    @PutMapping("/{id}/completions/{day}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void markDay(
            @PathVariable UUID id,
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate day) {
        habitService.markDay(id, day);
    }

    @DeleteMapping("/{id}/completions/{day}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void unmarkDay(
            @PathVariable UUID id,
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate day) {
        habitService.unmarkDay(id, day);
    }
}
