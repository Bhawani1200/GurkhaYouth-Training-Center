package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.SiteContentBlock;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SiteContentBlockRepository extends JpaRepository<SiteContentBlock, Long> {
    Optional<SiteContentBlock> findBySectionKey(String sectionKey);
    List<SiteContentBlock> findByActiveTrueOrderBySectionKeyAsc();
}
