package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.dto.HumDashDtos;
import com.gurkhayouth.api.entity.SiteContentBlock;
import com.gurkhayouth.api.entity.StudyResource;
import com.gurkhayouth.api.service.HumDashService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/public")
@RequiredArgsConstructor
public class PublicResourceController {

    private final HumDashService humDashService;

    @GetMapping("/resources")
    public ApiResponse<List<StudyResource>> listPublicResources(
            @RequestParam(required = false) String track,
            @RequestParam(required = false) String category
    ) {
        return ApiResponse.ok(humDashService.listResourcesPublic(track, category));
    }

    @GetMapping("/resources/{id}/download")
    public ResponseEntity<Void> downloadResource(@PathVariable Long id) {
        StudyResource resource = humDashService.recordDownload(id);
        return ResponseEntity.status(HttpStatus.FOUND)
                .header(HttpHeaders.LOCATION, URI.create(resource.getFileUrl()).toString())
                .build();
    }

    @GetMapping("/content")
    public ApiResponse<Map<String, SiteContentBlock>> getPublicContent() {
        return ApiResponse.ok(humDashService.getPublicContentMap());
    }

    @GetMapping("/weekly-papers")
    public ApiResponse<List<HumDashDtos.PublicWeeklyPaperDto>> getPublicWeeklyPapers(
            @RequestParam(required = false) String force
    ) {
        return ApiResponse.ok(humDashService.listWeeklyPapersPublic(force));
    }
}
