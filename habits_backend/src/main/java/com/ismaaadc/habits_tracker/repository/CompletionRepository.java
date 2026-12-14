package com.ismaaadc.habits_tracker.repository;

import java.util.Collection;
import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.ismaaadc.habits_tracker.models.entity.Completion;
import com.ismaaadc.habits_tracker.models.entity.CompletionId;

public interface CompletionRepository extends JpaRepository<Completion, CompletionId>{
    
    @Query("""
            select c from Completion c
            where c.id.habitId in :habitIds
            order by c.id.day
            """)
    List<Completion> findByHabitIds(@Param("habitIds") Collection<UUID> habitIds);

    
    @Query("""
        select c from Completion c
        where c.id.habitId in :habitId
        order by c.id.day
        """)
    List<Completion> findByHabitId(@Param("habitId") UUID habitId);
}
