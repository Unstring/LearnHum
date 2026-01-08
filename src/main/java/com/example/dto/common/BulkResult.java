package com.example.dto.common;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BulkResult<T> {
    private int successCount;
    private int failureCount;
    @Builder.Default
    private List<T> successful = new ArrayList<>();
    @Builder.Default
    private List<FailedItem> failed = new ArrayList<>();

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class FailedItem {
        private int index;
        private UUID id;
        private String error;
    }
}
