package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.dto.DashboardDto;
import com.gurkhayouth.api.dto.HumDashDtos;
import com.gurkhayouth.api.service.DashboardService;
import com.gurkhayouth.api.service.HumDashService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/dashboard")
@RequiredArgsConstructor
public class AdminDashboardController {

    private final DashboardService dashboardService;
    private final HumDashService humDashService;

    @GetMapping
    public ApiResponse<DashboardDto> getDashboard() {
        return ApiResponse.ok(dashboardService.getDashboard());
    }

    @GetMapping("/summary")
    public ApiResponse<HumDashDtos.DashboardSummaryDto> getSummary() {
        return ApiResponse.ok(humDashService.getDashboardSummary());
    }
}
