package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.WhyChooseUs;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WhyChooseUsRepository extends JpaRepository<WhyChooseUs, Long> {
    List<WhyChooseUs> findByActiveTrueOrderByDisplayOrderAsc();
    List<WhyChooseUs> findAllByOrderByDisplayOrderAsc();
}
