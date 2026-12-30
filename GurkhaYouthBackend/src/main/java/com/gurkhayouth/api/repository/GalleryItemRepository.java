package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.GalleryItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GalleryItemRepository extends JpaRepository<GalleryItem, Long> {
    List<GalleryItem> findAllByOrderBySortOrderAscCreatedAtDesc();
    List<GalleryItem> findByActiveTrueOrderBySortOrderAscCreatedAtDesc();
    List<GalleryItem> findByActiveTrueAndShowOnHomeTrueOrderBySortOrderAscCreatedAtDesc();
    List<GalleryItem> findByActiveTrueAndCategoryIgnoreCaseOrderBySortOrderAscCreatedAtDesc(String category);
}
