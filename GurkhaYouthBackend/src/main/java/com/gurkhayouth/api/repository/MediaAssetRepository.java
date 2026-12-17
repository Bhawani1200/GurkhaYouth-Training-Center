package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.MediaAsset;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MediaAssetRepository extends JpaRepository<MediaAsset, Long> {
    List<MediaAsset> findByCategoryOrderByCreatedAtDesc(String category);
    List<MediaAsset> findByShowOnHomeTrueOrderByDisplayOrderAscCreatedAtDesc();
    List<MediaAsset> findTop8ByOrderByCreatedAtDesc();

    @Query("""
        SELECT m FROM MediaAsset m
        WHERE (:category IS NULL OR :category = '' OR m.category = :category)
          AND (:q IS NULL OR :q = '' OR
               LOWER(m.title) LIKE LOWER(CONCAT('%', :q, '%')) OR
               LOWER(COALESCE(m.description, '')) LIKE LOWER(CONCAT('%', :q, '%')))
        ORDER BY m.createdAt DESC
    """)
    List<MediaAsset> search(@Param("category") String category, @Param("q") String q);
}
