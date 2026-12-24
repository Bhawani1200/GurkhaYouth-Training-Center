package com.gurkhayouth.api.repository;

import com.gurkhayouth.api.entity.RecruitProgressLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RecruitProgressLogRepository extends JpaRepository<RecruitProgressLog, Long> {
    List<RecruitProgressLog> findByLogMonthOrderByMemberIdAscWeekNumberAsc(String logMonth);
    List<RecruitProgressLog> findByMemberIdAndLogMonthOrderByWeekNumberAsc(Long memberId, String logMonth);
}
