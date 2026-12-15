package com.gurkhayouth.api.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;

public class PracticeDtos {

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class PublicPracticeSetSummaryDto {
        private Long id;
        private String title;
        private String slug;
        private Integer weekNumber;
        private String track;
        private String category;
        private String description;
        private Integer durationMinutes;
        private String questionPdfUrl;
        private String answerPdfUrl; // NULL before answerReleaseAt!
        private Instant publishAt;
        private Instant answerReleaseAt;
        private boolean answersUnlocked;
        private long questionCount;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class PublicPracticeQuestionDto {
        private Long id;
        private Integer questionOrder;
        private String questionType;
        private String questionText;
        private String imageUrl;
        private String optionsJson;
        // Strictly stripped (null) by server before answerReleaseAt!
        private String correctOption;
        private String modelAnswer;
        private String explanation;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class PublicPracticeSetDetailDto {
        private PublicPracticeSetSummaryDto practiceSet;
        private List<PublicPracticeQuestionDto> questions;
    }

    @Data
    public static class AdminPracticeSetRequest {
        @NotBlank
        private String title;
        private String slug;
        @NotNull @Min(1)
        private Integer weekNumber;
        @NotBlank
        private String track;
        @NotBlank
        private String category;
        private String description;
        @NotNull @Min(5)
        private Integer durationMinutes;
        private String questionPdfUrl;
        private String answerPdfUrl;
        private Instant publishAt;
        private Instant answerReleaseAt;
        private String status;
    }

    @Data
    public static class AdminPracticeQuestionRequest {
        @NotNull @Min(1)
        private Integer questionOrder;
        @NotBlank
        private String questionType;
        @NotBlank
        private String questionText;
        private String imageUrl;
        private String optionsJson;
        private String correctOption;
        private String modelAnswer;
        private String explanation;
    }
}
