package com.example.dto.organization;

import com.example.entity.enums.MemberStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class MemberResponse {
    private UUID id;
    private UserInfo user;
    private RoleInfo role;
    private MemberStatus status;
    private LocalDateTime joinedAt;
    private LocalDateTime invitedAt;
    private String invitedByEmail;

    @Data
    @Builder
    public static class UserInfo {
        private UUID id;
        private String email;
        private String firstName;
        private String lastName;
        private String profileImageUrl;
    }

    @Data
    @Builder
    public static class RoleInfo {
        private UUID id;
        private String name;
        private String description;
    }
}
