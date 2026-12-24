package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.dto.HumDashDtos;
import com.gurkhayouth.api.service.RecruitProgressService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/progress")
@RequiredArgsConstructor
public class AdminProgressController {

    private final RecruitProgressService progressService;

    @PostMapping
    public ApiResponse<HumDashDtos.ProgressLogItemDto> logProgress(
            @Valid @RequestBody HumDashDtos.ProgressLogRequest req
    ) {
        return ApiResponse.ok("Progress logged", progressService.logProgress(req));
    }

    @GetMapping("/monthly")
    public ApiResponse<List<HumDashDtos.MonthlyMemberProgressDto>> getMonthly(
            @RequestParam(required = false) String month,
            @RequestParam(required = false) String batch,
            @RequestParam(required = false) String force
    ) {
        return ApiResponse.ok(progressService.getMonthlySummary(month, batch, force));
    }

    @PostMapping("/send-all")
    public ApiResponse<HumDashDtos.SendReportResultDto> sendAll(
            @RequestParam(required = false) String month
    ) {
        return ApiResponse.ok("Monthly report dispatch complete", progressService.sendMonthlyReportsToAll(month));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteLog(@PathVariable Long id) {
        progressService.deleteLog(id);
        return ApiResponse.ok("Progress log deleted", null);
    }
}
