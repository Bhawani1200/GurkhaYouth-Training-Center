package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.MarqueeItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MarqueeItemRepository extends JpaRepository<MarqueeItem, Long> {
    List<MarqueeItem> findByActiveTrueOrderByDisplayOrderAsc();
    List<MarqueeItem> findAllByOrderByDisplayOrderAsc();
}
