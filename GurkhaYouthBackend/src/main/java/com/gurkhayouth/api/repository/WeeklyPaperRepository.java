package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.WeeklyPaper;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WeeklyPaperRepository extends JpaRepository<WeeklyPaper, Long> {
    long countByPublishedTrue();
    List<WeeklyPaper> findAllByOrderByCreatedAtDesc();
    List<WeeklyPaper> findByPublishedTrueOrderByCreatedAtDesc();
}
