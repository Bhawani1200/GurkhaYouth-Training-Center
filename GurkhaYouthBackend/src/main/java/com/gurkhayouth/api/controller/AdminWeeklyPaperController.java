package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.dto.HumDashDtos;
import com.gurkhayouth.api.entity.WeeklyPaper;
import com.gurkhayouth.api.service.HumDashService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/weekly-papers")
@RequiredArgsConstructor
public class AdminWeeklyPaperController {

    private final HumDashService humDashService;

    @GetMapping
    public ApiResponse<List<WeeklyPaper>> listAll() {
        return ApiResponse.ok(humDashService.listWeeklyPapersAdmin());
    }

    @PostMapping
    public ApiResponse<WeeklyPaper> create(@Valid @RequestBody HumDashDtos.WeeklyPaperRequest req) {
        return ApiResponse.ok("Weekly paper published", humDashService.createWeeklyPaper(req));
    }

    @PutMapping("/{id}")
    public ApiResponse<WeeklyPaper> update(
            @PathVariable Long id,
            @Valid @RequestBody HumDashDtos.WeeklyPaperRequest req
    ) {
        return ApiResponse.ok("Weekly paper updated", humDashService.updateWeeklyPaper(id, req));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        humDashService.deleteWeeklyPaper(id);
        return ApiResponse.ok("Weekly paper deleted", null);
    }
}
