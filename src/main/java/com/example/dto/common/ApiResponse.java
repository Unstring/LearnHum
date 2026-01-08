package com.example.dto.common;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse<T> {
    private T data;
    private Meta meta;
    private String status;
    private String message;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonInclude(JsonInclude.Include.NON_NULL)
    public static class Meta {
        private String timestamp;
        private String requestId;
        private Pagination pagination;
        private Integer count;
        private Long processingTimeMs;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Pagination {
        private int page;
        private int size;
        private long totalElements;
        private int totalPages;
        private boolean first;
        private boolean last;
        private boolean hasNext;
        private boolean hasPrevious;
    }

    // Success responses
    public static <T> ApiResponse<T> success(T data) {
        return ApiResponse.<T>builder()
                .status("success")
                .data(data)
                .meta(Meta.builder()
                        .timestamp(java.time.Instant.now().toString())
                        .build())
                .build();
    }

    public static <T> ApiResponse<T> success(T data, String message) {
        return ApiResponse.<T>builder()
                .status("success")
                .message(message)
                .data(data)
                .meta(Meta.builder()
                        .timestamp(java.time.Instant.now().toString())
                        .build())
                .build();
    }

    public static <T> ApiResponse<T> created(T data, String message) {
        return ApiResponse.<T>builder()
                .status("success")
                .message(message)
                .data(data)
                .meta(Meta.builder()
                        .timestamp(java.time.Instant.now().toString())
                        .build())
                .build();
    }

    public static <T> ApiResponse<java.util.List<T>> list(java.util.List<T> data, org.springframework.data.domain.Page<?> page) {
        return ApiResponse.<java.util.List<T>>builder()
                .status("success")
                .data(data)
                .meta(Meta.builder()
                        .timestamp(java.time.Instant.now().toString())
                        .count(data.size())
                        .pagination(Pagination.builder()
                                .page(page.getNumber())
                                .size(page.getSize())
                                .totalElements(page.getTotalElements())
                                .totalPages(page.getTotalPages())
                                .first(page.isFirst())
                                .last(page.isLast())
                                .hasNext(page.hasNext())
                                .hasPrevious(page.hasPrevious())
                                .build())
                        .build())
                .build();
    }

    public static <T> ApiResponse<T> deleted(String message) {
        return ApiResponse.<T>builder()
                .status("success")
                .message(message)
                .meta(Meta.builder()
                        .timestamp(java.time.Instant.now().toString())
                        .build())
                .build();
    }

    public static <T> ApiResponse<T> bulkResult(T data, int count, String message) {
        return ApiResponse.<T>builder()
                .status("success")
                .message(message)
                .data(data)
                .meta(Meta.builder()
                        .timestamp(java.time.Instant.now().toString())
                        .count(count)
                        .build())
                .build();
    }

    // Error responses
    public static <T> ApiResponse<T> error(String message) {
        return ApiResponse.<T>builder()
                .status("error")
                .message(message)
                .meta(Meta.builder()
                        .timestamp(java.time.Instant.now().toString())
                        .build())
                .build();
    }

    public static <T> ApiResponse<T> error(String message, T errors) {
        return ApiResponse.<T>builder()
                .status("error")
                .message(message)
                .data(errors)
                .meta(Meta.builder()
                        .timestamp(java.time.Instant.now().toString())
                        .build())
                .build();
    }
}
