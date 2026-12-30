package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "gallery_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GalleryItem extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 180)
    private String title;

    @Column(length = 255)
    private String caption;

    @Column(nullable = false, length = 80)
    @Builder.Default
    private String category = "Training Ground";

    @Column(name = "location_or_batch", length = 140)
    private String locationOrBatch;

    @Column(name = "image_url", nullable = false, columnDefinition = "TEXT")
    private String imageUrl;

    @Column(name = "sort_order", nullable = false)
    @Builder.Default
    private Integer sortOrder = 0;

    @Column(name = "show_on_home", nullable = false)
    @Builder.Default
    private boolean showOnHome = true;

    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private boolean active = true;

    // Compatibility getters for existing frontend GalleryGrid / MediaAsset shape
    @Transient
    public String getFileUrl() {
        return imageUrl;
    }

    @Transient
    public String getCaptionTitle() {
        return caption != null && !caption.isBlank() ? caption : title;
    }

    @Transient
    public String getCategoryLabel() {
        return category;
    }

    @Transient
    public Integer getDisplayOrder() {
        return sortOrder;
    }
}
