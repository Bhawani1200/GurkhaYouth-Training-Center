package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.PracticeSet;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface PracticeSetRepository extends JpaRepository<PracticeSet, Long> {
    List<PracticeSet> findByStatusAndPublishAtLessThanEqualOrderByWeekNumberDescPublishAtDesc(String status, Instant now);
    List<PracticeSet> findAllByOrderByWeekNumberDescCreatedAtDesc();
    Optional<PracticeSet> findBySlugAndStatus(String slug, String status);
    boolean existsBySlug(String slug);
    long countByStatus(String status);
}
