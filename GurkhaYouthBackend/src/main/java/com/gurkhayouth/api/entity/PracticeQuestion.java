package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "practice_questions")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class PracticeQuestion extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "practice_set_id", nullable = false)
    private PracticeSet practiceSet;

    @Column(name = "question_order", nullable = false)
    private Integer questionOrder;

    @Column(name = "question_type", nullable = false, length = 40)
    private String questionType;

    @Column(name = "question_text", nullable = false, columnDefinition = "TEXT")
    private String questionText;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "options_json", columnDefinition = "TEXT")
    private String optionsJson;

    @Column(name = "correct_option", length = 20)
    private String correctOption;

    @Column(name = "model_answer", columnDefinition = "TEXT")
    private String modelAnswer;

    @Column(columnDefinition = "TEXT")
    private String explanation;
}
