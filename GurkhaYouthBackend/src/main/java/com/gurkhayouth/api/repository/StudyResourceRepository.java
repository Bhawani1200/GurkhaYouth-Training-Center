package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.StudyResource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StudyResourceRepository extends JpaRepository<StudyResource, Long> {
    List<StudyResource> findAllByOrderByCreatedAtDesc();

    @Query("""
        SELECT r FROM StudyResource r
        WHERE r.active = true
          AND (:track IS NULL OR :track = '' OR :track = 'ALL' OR r.track = :track OR r.track = 'ALL')
          AND (:category IS NULL OR :category = '' OR :category = 'All' OR LOWER(r.category) = LOWER(:category))
        ORDER BY r.createdAt DESC
    """)
    List<StudyResource> findPublicFiltered(@Param("track") String track, @Param("category") String category);
}
