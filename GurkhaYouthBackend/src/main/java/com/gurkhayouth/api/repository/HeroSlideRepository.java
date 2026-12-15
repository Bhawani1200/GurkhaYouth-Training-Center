package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.HeroSlide;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface HeroSlideRepository extends JpaRepository<HeroSlide, Long> {
    List<HeroSlide> findByActiveTrueOrderByDisplayOrderAsc();
    List<HeroSlide> findAllByOrderByDisplayOrderAsc();
}
