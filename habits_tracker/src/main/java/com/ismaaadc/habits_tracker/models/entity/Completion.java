package com.ismaaadc.habits_tracker.models.entity;

import java.time.LocalDate;
import java.util.UUID;

import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
import jakarta.persistence.Table;

@Entity
@Table(name = "completions")
public class Completion {
    
    @EmbeddedId
    private CompletionId id;

    // Relación unidireccional: Habit no mantiene una colección de completions.
    // El borrado en cascada lo hace la base de datos (ON DELETE CASCADE).
    @MapsId("habitId")
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "habit_id")
    private Habit habit;

    protected Completion() {
        // requerido por JPA
    }

    public Completion(Habit habit, LocalDate day) {
        this.habit = habit;
        this.id = new CompletionId(habit.getId(), day);
    }

    public CompletionId getId() { return id; }
    public Habit getHabit() { return habit; }
    public UUID getHabitId() { return id.getHabitId(); }
    public LocalDate getDay() { return id.getDay(); }
}
