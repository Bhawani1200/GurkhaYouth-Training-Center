package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.SuccessStory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SuccessStoryRepository extends JpaRepository<SuccessStory, Long> {
    List<SuccessStory> findByActiveTrueOrderByFeaturedDescCreatedAtDesc();
    List<SuccessStory> findAllByOrderByCreatedAtDesc();
    long countByActiveTrue();
}
