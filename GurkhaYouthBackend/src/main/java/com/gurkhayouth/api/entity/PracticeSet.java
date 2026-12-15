package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "practice_sets")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class PracticeSet extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 220)
    private String title;

    @Column(nullable = false, unique = true, length = 240)
    private String slug;

    @Column(name = "week_number", nullable = false)
    private Integer weekNumber;

    @Column(nullable = false, length = 60)
    private String track;

    @Column(nullable = false, length = 80)
    private String category;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "duration_minutes", nullable = false)
    private Integer durationMinutes;

    @Column(name = "question_pdf_url", length = 500)
    private String questionPdfUrl;

    @Column(name = "answer_pdf_url", length = 500)
    private String answerPdfUrl;

    @Column(name = "publish_at", nullable = false)
    private Instant publishAt;

    @Column(name = "answer_release_at", nullable = false)
    private Instant answerReleaseAt;

    @Column(nullable = false, length = 30)
    private String status;
}
