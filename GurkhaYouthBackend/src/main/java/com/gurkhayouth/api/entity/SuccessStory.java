package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "success_stories")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SuccessStory extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "person_name", nullable = false, length = 150)
    private String personName;

    @Column(name = "role_tag", nullable = false, length = 120)
    private String roleTag;

    @Column(name = "selection_year")
    private Integer selectionYear;

    @Column(nullable = false, length = 60)
    private String track;

    @Column(nullable = false)
    private Integer rating;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String testimonial;

    @Column(name = "photo_url", length = 500)
    private String photoUrl;

    @Column(name = "is_featured", nullable = false)
    private boolean featured;

    @Column(name = "is_active", nullable = false)
    private boolean active;
}
