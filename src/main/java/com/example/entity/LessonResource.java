package com.example.entity;

import jakarta.persistence.Embeddable;
import lombok.*;

@Embeddable
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LessonResource {
    private String name;
    private String url;
    private String type;
    private Long sizeBytes;
}
