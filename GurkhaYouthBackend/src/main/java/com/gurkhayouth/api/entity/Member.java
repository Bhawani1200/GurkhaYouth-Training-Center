package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "members")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Member extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false, length = 150)
    private String fullName;

    @Column(nullable = false)
    private Integer age;

    @Column(nullable = false, length = 40)
    private String phone;

    @Column(length = 160)
    private String email;

    @Column(length = 100)
    private String district;

    @Column(length = 255)
    private String address;

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String gender = "MALE";

    @Column(name = "blood_type", length = 10)
    private String bloodType;

    @Column(name = "emergency_contact", length = 40)
    private String emergencyContact;

    @Column(name = "target_force", nullable = false, length = 40)
    private String targetForce;

    @Column(name = "batch_name", nullable = false, length = 100)
    private String batchName;

    @Column(name = "height_cm")
    private Double heightCm;

    @Column(name = "weight_kg")
    private Double weightKg;

    @Column(nullable = false, length = 30)
    private String status;

    @Column(name = "joined_at", nullable = false)
    private LocalDate joinedAt;
}
