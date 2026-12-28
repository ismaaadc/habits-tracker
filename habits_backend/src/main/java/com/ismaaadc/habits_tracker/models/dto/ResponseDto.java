package com.ismaaadc.habits_tracker.models.dto;

import java.time.LocalDateTime;

import io.swagger.v3.oas.annotations.media.Schema;

public record ResponseDto<T>(
        @Schema(description = "Indicador de éxito") boolean success,
        @Schema(description = "Mensaje de la respuesta") String message,
        @Schema(description = "Datos de la respuesta") T data,
        @Schema(description = "Marca de tiempo") LocalDateTime timestamp
    ) {

    public static <T> ResponseDto<T> success(T data) {
        return new ResponseDto<>(true, "OK", data, LocalDateTime.now());
    }

    public static <T> ResponseDto<T> success(String message, T data) {
        return new ResponseDto<>(true, message, data, LocalDateTime.now());
    }

    public static <T> ResponseDto<T> error(String message) {
        return new ResponseDto<>(false, message, null, LocalDateTime.now());
    }
}
