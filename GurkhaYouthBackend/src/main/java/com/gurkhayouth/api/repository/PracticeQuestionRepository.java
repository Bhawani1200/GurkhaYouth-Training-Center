package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.PracticeQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PracticeQuestionRepository extends JpaRepository<PracticeQuestion, Long> {
    List<PracticeQuestion> findByPracticeSetIdOrderByQuestionOrderAscIdAsc(Long practiceSetId);
    long countByPracticeSetId(Long practiceSetId);
}
