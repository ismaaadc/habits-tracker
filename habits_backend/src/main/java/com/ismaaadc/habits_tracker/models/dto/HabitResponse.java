package com.ismaaadc.habits_tracker.models.dto;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import com.ismaaadc.habits_tracker.models.entity.Habit;

public record HabitResponse(
    UUID id,
    String name,
    String description,
    String icon,
    String color,
    Instant createdAt,
    List<LocalDate> completions
) {
    public static HabitResponse from(Habit habit, List<LocalDate> completions) {
        return new HabitResponse(
                habit.getId(),
                habit.getName(),
                habit.getDescription(),
                habit.getIcon(),
                habit.getColor(),
                habit.getCreatedAt(),
                completions);
    }
}
