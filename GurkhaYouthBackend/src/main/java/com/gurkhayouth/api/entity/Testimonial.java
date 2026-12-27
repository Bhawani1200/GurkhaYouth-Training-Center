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

    @Column(name = "selected_program", length = 120)
    private String selectedProgram;

    @Column(name = "role_or_selection_tag", length = 140)
    private String roleOrSelectionTag;

    @Column(name = "batch_or_rank", length = 160)
    private String batchOrRank;

    @Column(name = "avatar_url", length = 500)
    private String avatarUrl;

    @Column(name = "photo_url", columnDefinition = "TEXT")
    private String photoUrl;

    @Column(nullable = false)
    private Integer rating;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;

    @Column(name = "is_featured", nullable = false)
    private boolean featured;

    @Column(name = "is_active", nullable = false)
    private boolean active;

    public String getSelectedProgram() {
        if (selectedProgram != null && !selectedProgram.isBlank()) return selectedProgram;
        return roleOrSelectionTag != null && !roleOrSelectionTag.isBlank()
                ? roleOrSelectionTag
                : preparationLabel;
    }

    public String getPhotoUrl() {
        return photoUrl != null && !photoUrl.isBlank() ? photoUrl : avatarUrl;
    }

    public boolean getIsActive() {
        return active;
    }
}
