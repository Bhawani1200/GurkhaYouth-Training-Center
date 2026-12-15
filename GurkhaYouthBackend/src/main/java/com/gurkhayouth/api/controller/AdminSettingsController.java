package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.entity.SiteSettings;
import com.gurkhayouth.api.service.SiteSettingsService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/settings")
@RequiredArgsConstructor
public class AdminSettingsController {

    private final SiteSettingsService siteSettingsService;

    @GetMapping
    public ApiResponse<SiteSettings> getSettings() {
        return ApiResponse.ok(siteSettingsService.getSettings());
    }

    @PutMapping
    public ApiResponse<SiteSettings> updateSettings(@RequestBody SiteSettings settings) {
        return ApiResponse.ok("Site settings updated", siteSettingsService.updateSettings(settings));
    }
}
