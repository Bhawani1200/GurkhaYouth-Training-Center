package com.gurkhayouth.api.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.Instant;

public class ContentDtos {

    @Data
    public static class HeroSlideRequest {
        private String eyebrowLabel = "00 / THE PREPARATION HUB";
        @NotBlank private String title;
        private String subtitle;
        private String caption;
        @NotBlank private String imageUrl;
        private String ctaText;
        private String ctaLink;
        private String secondaryCtaText;
        private String secondaryCtaLink;
        private Integer displayOrder = 0;
        private boolean active = true;
    }

    @Data
    public static class ServiceItemRequest {
        @NotBlank private String title;
        private String slug;
        private String iconName = "book";
        @NotBlank private String shortDescription;
        @NotBlank private String fullContentHtml;
        private Integer displayOrder = 0;
        private boolean active = true;
    }

    @Data
    public static class HighlightPillarRequest {
        @NotBlank private String title;
        @NotBlank private String description;
        private String iconName = "shield";
        private String themeVariant = "DARK"; // DARK | ACCENT
        private Integer displayOrder = 0;
        private boolean active = true;
    }

    @Data
    public static class TestimonialRequest {
        @NotBlank private String quoteText;
        private String authorName;
        private String preparationLabel;
        private String selectedProgram;
        private String roleOrSelectionTag;
        private String batchOrRank;
        private String avatarUrl;
        private String photoUrl;
        @Min(1) @Max(5) private Integer rating = 5;
        private Integer displayOrder = 0;
        private boolean featured = true;
        private Boolean active;
        private Boolean isActive;

        public boolean resolveActive() {
            if (isActive != null) return isActive;
            if (active != null) return active;
            return true;
        }
    }

    @Data
    public static class MarqueeItemRequest {
        @NotBlank private String label;
        private String iconOrLogoUrl;
        private Integer displayOrder = 0;
        private boolean active = true;
    }

    @Data
    public static class ProgramRequest {
        @NotBlank private String title;
        private String slug;
        @NotBlank private String track;
        @NotBlank private String category;
        @NotBlank private String batchStatus;
        @NotBlank private String shortDescription;
        @NotBlank private String fullDescription;
        @NotBlank private String duration;
        @NotBlank private String feeLabel;
        private String thumbnailUrl;
        private String iconName = "shield";
        private Integer displayOrder = 0;
        private boolean featured = false;
        private boolean archived = false;
    }

    @Data
    public static class PackageRequest {
        @NotBlank private String name;
        private String badge;
        @NotBlank private String priceLabel;
        @NotBlank private String durationLabel;
        private String description;
        private String featuresJson = "[]";
        private boolean popular = false;
        private Integer displayOrder = 0;
        private boolean active = true;
    }

    @Data
    public static class WhyChooseUsRequest {
        @NotBlank private String title;
        @NotBlank private String description;
        private String iconName = "shield";
        private Integer displayOrder = 0;
        private boolean active = true;
    }

    @Data
    public static class InstructorRequest {
        @NotBlank private String fullName;
        @NotBlank private String rankOrRole;
        private String bio;
        private String photoUrl;
        private Integer experienceYears = 5;
        private Integer displayOrder = 0;
        private boolean active = true;
    }

    @Data
    public static class SuccessStoryRequest {
        private String personName;
        private String roleTag;
        private Integer selectionYear;
        private String track = "BRITISH_ARMY";
        @Min(1) @Max(5) private Integer rating = 5;
        private String testimonial;
        private String photoUrl;
        private String pathwayTag;
        private String storyNumber;
        @NotBlank private String title;
        @NotBlank private String narrative;
        @NotBlank private String takeaway;
        private Integer displayOrder = 0;
        private boolean featured = true;
        private boolean active = true;
    }

    @Data
    public static class NoticeRequest {
        @NotBlank private String title;
        private String slug;
        @NotBlank private String category;
        @NotBlank private String excerpt;
        @NotBlank private String contentHtml;
        private String thumbnailUrl;
        private String attachmentUrl;
        private Instant publishedAt;
        private String authorName = "Admin";
        private String status = "PUBLISHED";
    }

    @Data
    public static class FaqRequest {
        @NotBlank private String category;
        @NotBlank private String question;
        @NotBlank private String answer;
        private Integer displayOrder = 0;
        private boolean active = true;
    }
}
