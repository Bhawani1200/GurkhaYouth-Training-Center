package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "hero_slides")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class HeroSlide extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "eyebrow_label", length = 120)
    private String eyebrowLabel;

    @Column(nullable = false, length = 180)
    private String title;

    @Column(length = 300)
    private String subtitle;

    @Column(length = 300)
    private String caption;

    @Column(name = "image_url", nullable = false, length = 500)
    private String imageUrl;

    @Column(name = "cta_text", length = 80)
    private String ctaText;

    @Column(name = "cta_link", length = 300)
    private String ctaLink;

    @Column(name = "secondary_cta_text", length = 80)
    private String secondaryCtaText;

    @Column(name = "secondary_cta_link", length = 300)
    private String secondaryCtaLink;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;

    @Column(name = "is_active", nullable = false)
    private boolean active;
}
