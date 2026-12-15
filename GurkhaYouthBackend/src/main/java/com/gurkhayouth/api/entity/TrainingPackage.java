package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "packages")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TrainingPackage extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(length = 60)
    private String badge;

    @Column(name = "price_label", nullable = false, length = 100)
    private String priceLabel;

    @Column(name = "duration_label", nullable = false, length = 80)
    private String durationLabel;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "features_json", nullable = false, columnDefinition = "TEXT")
    private String featuresJson;

    @Column(name = "is_popular", nullable = false)
    private boolean popular;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;

    @Column(name = "is_active", nullable = false)
    private boolean active;
}
