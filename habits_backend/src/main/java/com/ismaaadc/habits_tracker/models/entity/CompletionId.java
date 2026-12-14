package com.ismaaadc.habits_tracker.models.entity;

import java.time.LocalDate;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.Data;

@Embeddable
@Data
public class CompletionId {
    
    @Column(name = "habit_id")
    private UUID habitId;

    @Column(name = "day")
    private LocalDate day;

    protected CompletionId() {
        // requerido por JPA
    }

    public CompletionId(UUID habitId, LocalDate day) {
        this.habitId = habitId;
        this.day = day;
    }
}
