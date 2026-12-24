package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.dto.HumDashDtos;
import com.gurkhayouth.api.entity.StudyResource;
import com.gurkhayouth.api.service.HumDashService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/resources")
@RequiredArgsConstructor
public class AdminResourceController {

    private final HumDashService humDashService;

    @GetMapping
    public ApiResponse<List<StudyResource>> listResources() {
        return ApiResponse.ok(humDashService.listResourcesAdmin());
    }

    @PostMapping
    public ApiResponse<StudyResource> createResource(@Valid @RequestBody HumDashDtos.StudyResourceRequest req) {
        return ApiResponse.ok("Resource created", humDashService.createResource(req));
    }

    @PutMapping("/{id}")
    public ApiResponse<StudyResource> updateResource(
            @PathVariable Long id,
            @Valid @RequestBody HumDashDtos.StudyResourceRequest req
    ) {
        return ApiResponse.ok("Resource updated", humDashService.updateResource(id, req));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteResource(@PathVariable Long id) {
        humDashService.deleteResource(id);
        return ApiResponse.ok("Resource deleted", null);
    }
}
