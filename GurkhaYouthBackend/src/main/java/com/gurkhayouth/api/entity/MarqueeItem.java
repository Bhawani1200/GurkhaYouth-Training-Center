package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "marquee_items")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class MarqueeItem extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 160)
    private String label;

    @Column(name = "icon_or_logo_url", length = 500)
    private String iconOrLogoUrl;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;

    @Column(name = "is_active", nullable = false)
    private boolean active;
}
