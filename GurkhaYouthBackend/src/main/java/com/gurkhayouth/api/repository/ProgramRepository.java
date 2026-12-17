package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.Program;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProgramRepository extends JpaRepository<Program, Long> {
    List<Program> findByArchivedFalseOrderByDisplayOrderAscFeaturedDescCreatedAtDesc();
    List<Program> findByArchivedFalseOrderByFeaturedDescCreatedAtDesc();
    List<Program> findAllByOrderByDisplayOrderAscCreatedAtDesc();
    List<Program> findAllByOrderByCreatedAtDesc();
    Optional<Program> findBySlugAndArchivedFalse(String slug);
    boolean existsBySlug(String slug);
    long countByArchivedFalse();
    long countByArchivedFalseAndBatchStatus(String batchStatus);
}
