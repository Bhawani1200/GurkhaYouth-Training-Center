package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.Member;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MemberRepository extends JpaRepository<Member, Long> {
    long countByStatus(String status);
    long countByTargetForce(String targetForce);
    List<Member> findAllByOrderByCreatedAtDesc();
    List<Member> findByStatusOrderByFullNameAsc(String status);

    @Query("""
        SELECT m FROM Member m
        WHERE (:targetForce IS NULL OR :targetForce = '' OR m.targetForce = :targetForce)
          AND (:status IS NULL OR :status = '' OR m.status = :status)
          AND (:batchName IS NULL OR :batchName = '' OR LOWER(m.batchName) LIKE LOWER(CONCAT('%', :batchName, '%')))
          AND (:q IS NULL OR :q = '' OR
               LOWER(m.fullName) LIKE LOWER(CONCAT('%', :q, '%')) OR
               LOWER(m.phone) LIKE LOWER(CONCAT('%', :q, '%')) OR
               LOWER(COALESCE(m.district, '')) LIKE LOWER(CONCAT('%', :q, '%')))
        ORDER BY m.createdAt DESC
    """)
    List<Member> search(
            @Param("targetForce") String targetForce,
            @Param("status") String status,
            @Param("batchName") String batchName,
            @Param("q") String q
    );
}
