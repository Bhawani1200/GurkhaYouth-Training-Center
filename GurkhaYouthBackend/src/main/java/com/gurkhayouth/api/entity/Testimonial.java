package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "testimonials")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Testimonial extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "quote_text", nullable = false, columnDefinition = "TEXT")
    private String quoteText;

    @Column(name = "author_name", length = 150)
    private String authorName;

    @Column(name = "preparation_label", nullable = false, length = 120)
    private String preparationLabel;

    @Column(name = "role_or_selection_tag", length = 140)
    private String roleOrSelectionTag;

    @Column(name = "avatar_url", length = 500)
    private String avatarUrl;

    @Column(nullable = false)
    private Integer rating;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;

    @Column(name = "is_featured", nullable = false)
    private boolean featured;

    @Column(name = "is_active", nullable = false)
    private boolean active;
}
