package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.dto.HumDashDtos;
import com.gurkhayouth.api.entity.Notice;
import com.gurkhayouth.api.service.HumDashService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/blogs")
@RequiredArgsConstructor
public class AdminBlogController {

    private final HumDashService humDashService;

    @GetMapping
    public ApiResponse<List<Notice>> listAll() {
        return ApiResponse.ok(humDashService.listBlogsAdmin());
    }

    @PostMapping
    public ApiResponse<Notice> create(@Valid @RequestBody HumDashDtos.BlogRequest req) {
        return ApiResponse.ok("Blog/Notice created", humDashService.createBlog(req));
    }

    @PutMapping("/{id}")
    public ApiResponse<Notice> update(@PathVariable Long id, @Valid @RequestBody HumDashDtos.BlogRequest req) {
        return ApiResponse.ok("Blog/Notice updated", humDashService.updateBlog(id, req));
    }

    @PatchMapping("/{id}/publish")
    public ApiResponse<Notice> togglePublish(@PathVariable Long id) {
        return ApiResponse.ok("Publish status toggled", humDashService.toggleBlogPublish(id));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        humDashService.deleteBlog(id);
        return ApiResponse.ok("Blog/Notice deleted", null);
    }
}
