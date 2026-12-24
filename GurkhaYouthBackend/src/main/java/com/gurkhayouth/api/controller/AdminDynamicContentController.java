package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.dto.HumDashDtos;
import com.gurkhayouth.api.entity.SiteContentBlock;
import com.gurkhayouth.api.service.HumDashService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/content")
@RequiredArgsConstructor
public class AdminDynamicContentController {

    private final HumDashService humDashService;

    @GetMapping
    public ApiResponse<List<SiteContentBlock>> listAll() {
        return ApiResponse.ok(humDashService.listContentAdmin());
    }

    @PutMapping("/{sectionKey}")
    public ApiResponse<SiteContentBlock> upsert(
            @PathVariable String sectionKey,
            @Valid @RequestBody HumDashDtos.SiteContentBlockRequest req
    ) {
        return ApiResponse.ok("Content block saved", humDashService.upsertContentBlock(sectionKey, req));
    }
}
