package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.ServiceItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ServiceItemRepository extends JpaRepository<ServiceItem, Long> {
    List<ServiceItem> findByActiveTrueOrderByDisplayOrderAsc();
    List<ServiceItem> findAllByOrderByDisplayOrderAsc();
    Optional<ServiceItem> findBySlugAndActiveTrue(String slug);
    boolean existsBySlug(String slug);
}
