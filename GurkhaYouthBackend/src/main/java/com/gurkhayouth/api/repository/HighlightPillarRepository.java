package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.HighlightPillar;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface HighlightPillarRepository extends JpaRepository<HighlightPillar, Long> {
    List<HighlightPillar> findByActiveTrueOrderByDisplayOrderAsc();
    List<HighlightPillar> findAllByOrderByDisplayOrderAsc();
}
