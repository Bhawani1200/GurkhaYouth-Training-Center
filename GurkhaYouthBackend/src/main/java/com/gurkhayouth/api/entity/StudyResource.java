package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "study_resources")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class StudyResource extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, length = 40)
    private String track;

    @Column(nullable = false, length = 80)
    private String category;

    @Column(name = "file_url", nullable = false, length = 600)
    private String fileUrl;

    @Column(name = "file_size_label", nullable = false, length = 40)
    private String fileSizeLabel;

    @Column(name = "storage_type", nullable = false, length = 30)
    private String storageType;

    @Column(name = "download_count", nullable = false)
    @Builder.Default
    private Integer downloadCount = 0;

    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private boolean active = true;
}
