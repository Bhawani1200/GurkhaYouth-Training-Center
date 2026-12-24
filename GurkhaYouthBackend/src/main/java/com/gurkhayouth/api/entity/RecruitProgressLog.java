package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(
    name = "recruit_progress_logs",
    uniqueConstraints = @UniqueConstraint(name = "uq_recruit_progress_member_month_week", columnNames = {"member_id", "log_month", "week_number"})
)
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class RecruitProgressLog extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "member_id", nullable = false)
    private Member member;

    @Column(name = "log_month", nullable = false, length = 7)
    private String logMonth;

    @Column(name = "week_number", nullable = false)
    private Integer weekNumber;

    @Column(name = "heaves_count", nullable = false)
    private Integer heavesCount;

    @Column(name = "running_seconds", nullable = false)
    private Integer runningSeconds;

    @Column(name = "run_800m_seconds", nullable = false)
    private Integer run800mSeconds;

    @Column(name = "english_score", nullable = false, columnDefinition = "NUMERIC(5,2)")
    private Double englishScore;

    @Column(name = "math_score", nullable = false, columnDefinition = "NUMERIC(5,2)")
    private Double mathScore;

    @Column(name = "other_activity_name", length = 120)
    private String otherActivityName;

    @Column(name = "other_activity_score", nullable = false)
    private Integer otherActivityScore;

    @Column(columnDefinition = "TEXT")
    private String remarks;

    @Column(name = "logged_at", nullable = false)
    private Instant loggedAt;
}
