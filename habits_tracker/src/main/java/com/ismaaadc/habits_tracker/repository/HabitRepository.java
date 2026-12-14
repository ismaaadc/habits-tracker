package com.ismaaadc.habits_tracker.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ismaaadc.habits_tracker.models.entity.Habit;

public interface HabitRepository extends JpaRepository<Habit, UUID>{
    
}
