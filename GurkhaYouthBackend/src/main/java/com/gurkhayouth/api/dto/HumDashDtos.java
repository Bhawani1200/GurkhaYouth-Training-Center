package com.gurkhayouth.api.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

public class HumDashDtos {

    @Data
    public static class MemberRequest {
        @NotBlank @Size(max = 150)
        private String fullName;
        @Min(16) @Max(30)
        private Integer age = 19;
        @NotBlank @Size(max = 40)
        private String phone;
        @Email @Size(max = 160)
        private String email;
        @Size(max = 100)
        private String district;
        @NotBlank @Size(max = 40)
        private String targetForce;
        @NotBlank @Size(max = 100)
        private String batchName;
        private Double heightCm;
        private Double weightKg;
        @Size(max = 30)
        private String status = "ACTIVE";
        private LocalDate joinedAt;
    }

    @Data
    public static class ProgressLogRequest {
        @NotNull
        private Long memberId;
        @NotBlank @Pattern(regexp = "^\\d{4}-\\d{2}$", message = "Month must be YYYY-MM")
        private String logMonth;
        @NotNull @Min(1) @Max(5)
        private Integer weekNumber;
        @NotNull @Min(0) @Max(100)
        private Integer heavesCount;
        @NotBlank
        private String runningTime;
        @Size(max = 120)
        private String otherActivityName;
        @NotNull @Min(0) @Max(100)
        private Integer otherActivityScore;
        private String remarks;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class ProgressLogItemDto {
        private Long id;
        private Integer weekNumber;
        private Integer heavesCount;
        private Integer runningSeconds;
        private String runningTimeFormatted;
        private String otherActivityName;
        private Integer otherActivityScore;
        private String remarks;
        private Instant loggedAt;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class MonthlyMemberProgressDto {
        private Long memberId;
        private String fullName;
        private String phone;
        private String email;
        private String targetForce;
        private String batchName;
        private String logMonth;
        private int weeksLogged;
        private double avgHeaves;
        private int avgRunningSeconds;
        private String avgRunningFormatted;
        private int avgOtherScore;
        private int overallReadinessPct;
        private String rating;
        private List<ProgressLogItemDto> logs;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class SendReportResultDto {
        private String month;
        private int totalMembers;
        private int emailedCount;
        private int skippedCount;
        private String note;
    }

    @Data
    public static class StudyResourceRequest {
        @NotBlank @Size(max = 200)
        private String title;
        private String description;
        @NotBlank @Size(max = 40)
        private String track = "ALL";
        @NotBlank @Size(max = 80)
        private String category;
        @NotBlank @Size(max = 600)
        private String fileUrl;
        @Size(max = 40)
        private String fileSizeLabel = "1.2 MB PDF";
        @Size(max = 30)
        private String storageType = "EXTERNAL_URL";
        private boolean active = true;
    }

    @Data
    public static class SiteContentBlockRequest {
        @NotBlank @Size(max = 180)
        private String title;
        @NotBlank
        private String payloadJson;
        private boolean active = true;
    }

    @Data
    public static class BlogRequest {
        @NotBlank @Size(max = 220)
        private String title;
        @Size(max = 240)
        private String slug;
        @Size(max = 40)
        private String track = "GENERAL";
        @NotBlank @Size(max = 80)
        private String category;
        @NotBlank
        private String excerpt;
        @NotBlank
        private String contentHtml;
        private String thumbnailUrl;
        private String attachmentUrl;
        @Size(max = 30)
        private String status = "PUBLISHED";
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class TrendPointDto {
        private String month;
        private long inquiries;
        private long enrollments;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class ForceBreakdownDto {
        private String force;
        private long count;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class DashboardSummaryDto {
        private long activeMembers;
        private long unreadMessages;
        private int avgMonthlyReadinessPct;
        private long totalPdfDownloads;
        private List<TrendPointDto> trends;
        private List<ForceBreakdownDto> forceBreakdown;
        private List<Map<String, Object>> latestMessages;
        private List<MonthlyMemberProgressDto> topRecruits;
    }
}
