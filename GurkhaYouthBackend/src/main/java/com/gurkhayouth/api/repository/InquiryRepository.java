package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.Inquiry;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface InquiryRepository extends JpaRepository<Inquiry, Long> {
    long countByStatus(String status);
    long countByReadFalse();
    List<Inquiry> findTop5ByOrderByCreatedAtDesc();
    List<Inquiry> findTop8ByOrderByCreatedAtDesc();

    @Query("""
        SELECT i FROM Inquiry i
        WHERE (:status IS NULL OR :status = '' OR i.status = :status)
          AND (:q IS NULL OR :q = '' OR
               LOWER(i.fullName) LIKE LOWER(CONCAT('%', :q, '%')) OR
               LOWER(i.phone) LIKE LOWER(CONCAT('%', :q, '%')) OR
               LOWER(COALESCE(i.district, '')) LIKE LOWER(CONCAT('%', :q, '%')) OR
               LOWER(COALESCE(i.email, '')) LIKE LOWER(CONCAT('%', :q, '%')))
        ORDER BY i.createdAt DESC
    """)
    Page<Inquiry> search(@Param("status") String status, @Param("q") String q, Pageable pageable);
}
