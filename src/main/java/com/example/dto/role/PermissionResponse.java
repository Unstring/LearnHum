package com.example.dto.role;

import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class PermissionResponse {
    private UUID id;
    private String name;
    private String description;
    private String resource;
    private String action;
    private String category;
    private int displayOrder;
    private boolean active;
}
