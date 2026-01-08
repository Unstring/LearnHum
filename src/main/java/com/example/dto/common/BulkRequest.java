package com.example.dto.common;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.List;
import java.util.UUID;

@Data
public class BulkRequest<T> {
    @NotEmpty(message = "Items list cannot be empty")
    @Size(max = 100, message = "Maximum 100 items allowed per bulk operation")
    @Valid
    private List<T> items;
}
