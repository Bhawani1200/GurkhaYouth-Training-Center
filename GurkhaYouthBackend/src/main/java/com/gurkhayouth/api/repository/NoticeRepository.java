package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.Notice;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface NoticeRepository extends JpaRepository<Notice, Long> {
    List<Notice> findByStatusOrderByPublishedAtDesc(String status);
    List<Notice> findAllByOrderByPublishedAtDesc();
    Optional<Notice> findBySlugAndStatus(String slug, String status);
    boolean existsBySlug(String slug);
}
