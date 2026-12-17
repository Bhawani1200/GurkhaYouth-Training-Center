package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "programs")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Program extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 180)
    private String title;

    @Column(nullable = false, unique = true, length = 200)
    private String slug;

    @Column(nullable = false, length = 60)
    private String track;

    @Column(nullable = false, length = 80)
    private String category;

    @Column(name = "batch_status", nullable = false, length = 40)
    private String batchStatus;

    @Column(name = "short_description", nullable = false, columnDefinition = "TEXT")
    private String shortDescription;

    @Column(name = "full_description", nullable = false, columnDefinition = "TEXT")
    private String fullDescription;

    @Column(nullable = false, length = 80)
    private String duration;

    @Column(name = "fee_label", nullable = false, length = 100)
    private String feeLabel;

    @Column(name = "thumbnail_url", length = 500)
    private String thumbnailUrl;

    @Column(name = "icon_name", length = 60)
    private String iconName;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;

    @Column(name = "is_featured", nullable = false)
    private boolean featured;

    @Column(name = "is_archived", nullable = false)
    private boolean archived;
}
