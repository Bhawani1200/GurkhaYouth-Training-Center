package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.RecruitProgressLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RecruitProgressLogRepository extends JpaRepository<RecruitProgressLog, Long> {
    List<RecruitProgressLog> findByLogMonthOrderByMemberIdAscWeekNumberAsc(String logMonth);
    List<RecruitProgressLog> findByMemberIdAndLogMonthOrderByWeekNumberAsc(Long memberId, String logMonth);
    Optional<RecruitProgressLog> findByMemberIdAndLogMonthAndWeekNumber(Long memberId, String logMonth, Integer weekNumber);
}
