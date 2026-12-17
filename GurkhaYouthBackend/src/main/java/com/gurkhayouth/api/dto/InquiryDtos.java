package com.gurkhayouth.api.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

public class InquiryDtos {

    @Data
    public static class PublicInquiryRequest {
        @NotBlank(message = "Full name is required")
        @Size(max = 150)
        private String fullName;

        @Min(value = 14, message = "Age must be at least 14")
        @Max(value = 40, message = "Age must be at most 40")
        private Integer age;

        @NotBlank(message = "Phone number is required")
        @Size(min = 7, max = 40)
        private String phone;

        @Email(message = "Invalid email format")
        @Size(max = 160)
        private String email;

        @Size(max = 100)
        private String district;

        @Size(max = 80)
        private String preferredTrack;

        @Size(max = 120)
        private String selectedProgram;

        @Size(max = 60)
        private String inquiryType;

        @Size(max = 2000)
        private String message;
    }

    @Data
    public static class AdminInquiryUpdateRequest {
        @NotBlank
        private String status; // NEW, CONTACTED, ENROLLED, ARCHIVED
        private String adminNotes;
    }
}
