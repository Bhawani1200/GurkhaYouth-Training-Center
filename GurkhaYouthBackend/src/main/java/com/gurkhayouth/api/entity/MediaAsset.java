package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "media_assets")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class MediaAsset extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 180)
    private String title;

    @Column(nullable = false, length = 60)
    private String category;

    @Column(name = "category_label", length = 100)
    private String categoryLabel;

    @Column(name = "caption_title", length = 160)
    private String captionTitle;

    @Column(name = "location_or_batch", length = 120)
    private String locationOrBatch;

    @Column(name = "show_on_home", nullable = false)
    private boolean showOnHome;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;

    @Column(name = "storage_type", nullable = false, length = 30)
    private String storageType;

    @Column(name = "file_url", nullable = false, length = 600)
    private String fileUrl;

    @Column(name = "mime_type", length = 120)
    private String mimeType;

    @Column(name = "file_size_bytes")
    private Long fileSizeBytes;

    @Column(columnDefinition = "TEXT")
    private String description;
}
