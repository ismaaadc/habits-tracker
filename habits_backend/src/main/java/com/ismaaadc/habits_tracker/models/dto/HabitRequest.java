package com.ismaaadc.habits_tracker.models.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record HabitRequest(
    @NotBlank
    @Size(max = 40)
    String name,

    @Size(max = 80)
    String description,

    @NotBlank
    @Size(max = 32)
    String icon,

    @NotBlank
    @Pattern(regexp = "^#[0-9a-fA-F]{6}$", message = "Debe tener el formato #rrggbb")
    String color
) {
    
}
