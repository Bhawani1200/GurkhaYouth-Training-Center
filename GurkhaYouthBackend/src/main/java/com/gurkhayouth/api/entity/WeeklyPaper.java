package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "weekly_papers")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class WeeklyPaper extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(name = "week_label", nullable = false, length = 80)
    private String weekLabel;

    @Column(name = "target_force", nullable = false, length = 40)
    private String targetForce;

    @Column(name = "duration_minutes", nullable = false)
    private Integer durationMinutes;

    @Column(name = "paper_pdf_url", nullable = false, length = 600)
    private String paperPdfUrl;

    @Column(name = "answer_pdf_url", length = 600)
    private String answerPdfUrl;

    @Column(name = "answer_release_at", nullable = false)
    private Instant answerReleaseAt;

    @Column(name = "is_published", nullable = false)
    @Builder.Default
    private boolean published = true;
}
