package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "highlight_pillars")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class HighlightPillar extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "icon_name", nullable = false, length = 60)
    private String iconName;

    @Column(name = "theme_variant", nullable = false, length = 20)
    private String themeVariant; // DARK | ACCENT

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;

    @Column(name = "is_active", nullable = false)
    private boolean active;
}
