package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "inquiries")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Inquiry extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false, length = 150)
    private String fullName;

    private Integer age;

    @Column(nullable = false, length = 40)
    private String phone;

    @Column(length = 160)
    private String email;

    @Column(length = 100)
    private String district;

    @Column(name = "preferred_track", length = 80)
    private String preferredTrack;

    @Column(name = "selected_program", length = 120)
    private String selectedProgram;

    @Column(name = "inquiry_type", nullable = false, length = 60)
    private String inquiryType;

    @Column(columnDefinition = "TEXT")
    private String message;

    @Column(nullable = false, length = 30)
    private String status;

    @Column(name = "is_read", nullable = false)
    @Builder.Default
    private boolean read = false;

    @Column(name = "admin_notes", columnDefinition = "TEXT")
    private String adminNotes;
}
