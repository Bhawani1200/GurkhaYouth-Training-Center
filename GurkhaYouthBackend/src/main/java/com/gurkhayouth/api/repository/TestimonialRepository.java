package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.Testimonial;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TestimonialRepository extends JpaRepository<Testimonial, Long> {
    List<Testimonial> findByActiveTrueOrderByCreatedAtDesc();
    List<Testimonial> findAllByOrderByCreatedAtDesc();
    List<Testimonial> findByActiveTrueOrderByDisplayOrderAscCreatedAtDesc();
    List<Testimonial> findAllByOrderByDisplayOrderAscCreatedAtDesc();
}
