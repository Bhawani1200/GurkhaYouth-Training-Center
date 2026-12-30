package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.common.ResourceNotFoundException;
import com.gurkhayouth.api.entity.GalleryItem;
import com.gurkhayouth.api.repository.GalleryItemRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/gallery")
@RequiredArgsConstructor
public class AdminGalleryController {

    private final GalleryItemRepository galleryItemRepository;

    @Data
    public static class GalleryItemRequest {
        private String title;
        private String caption;
        private String category = "Drill";
        private String locationOrBatch;
        @NotBlank
        private String imageUrl;
        private Integer sortOrder = 0;
        private Boolean showOnHome = true;
        private Boolean active = true;
    }

    @GetMapping
    public ApiResponse<List<GalleryItem>> listAll() {
        return ApiResponse.ok(galleryItemRepository.findAllByOrderBySortOrderAscCreatedAtDesc());
    }

    @PostMapping
    public ApiResponse<GalleryItem> create(@Valid @RequestBody GalleryItemRequest req) {
        String resolvedCategory = req.getCategory() != null && !req.getCategory().isBlank() ? req.getCategory().trim() : "Drill";
        String resolvedTitle = req.getTitle() != null && !req.getTitle().isBlank() ? req.getTitle().trim() : resolvedCategory;
        GalleryItem item = GalleryItem.builder()
                .title(resolvedTitle)
                .caption(req.getCaption() != null && !req.getCaption().isBlank() ? req.getCaption().trim() : null)
                .category(resolvedCategory)
                .locationOrBatch(req.getLocationOrBatch() != null && !req.getLocationOrBatch().isBlank() ? req.getLocationOrBatch().trim() : null)
                .imageUrl(req.getImageUrl().trim())
                .sortOrder(req.getSortOrder() != null ? req.getSortOrder() : 0)
                .showOnHome(req.getShowOnHome() != null ? req.getShowOnHome() : true)
                .active(req.getActive() != null ? req.getActive() : true)
                .build();
        return ApiResponse.ok("Gallery photo added", galleryItemRepository.save(item));
    }

    @PutMapping("/{id}")
    public ApiResponse<GalleryItem> update(@PathVariable Long id, @Valid @RequestBody GalleryItemRequest req) {
        return ApiResponse.ok("Gallery photo updated", applyUpdate(id, req));
    }

    @PatchMapping("/{id}")
    public ApiResponse<GalleryItem> patch(@PathVariable Long id, @Valid @RequestBody GalleryItemRequest req) {
        return ApiResponse.ok("Gallery photo updated", applyUpdate(id, req));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        if (!galleryItemRepository.existsById(id)) {
            throw new ResourceNotFoundException("Gallery photo not found");
        }
        galleryItemRepository.deleteById(id);
        return ApiResponse.ok("Gallery photo deleted", null);
    }

    private GalleryItem applyUpdate(Long id, GalleryItemRequest req) {
        GalleryItem item = galleryItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Gallery photo not found"));
        String resolvedCategory = req.getCategory() != null && !req.getCategory().isBlank() ? req.getCategory().trim() : "Drill";
        String resolvedTitle = req.getTitle() != null && !req.getTitle().isBlank() ? req.getTitle().trim() : resolvedCategory;
        item.setTitle(resolvedTitle);
        item.setCaption(req.getCaption() != null && !req.getCaption().isBlank() ? req.getCaption().trim() : null);
        item.setCategory(resolvedCategory);
        item.setLocationOrBatch(req.getLocationOrBatch() != null && !req.getLocationOrBatch().isBlank() ? req.getLocationOrBatch().trim() : null);
        item.setImageUrl(req.getImageUrl().trim());
        item.setSortOrder(req.getSortOrder() != null ? req.getSortOrder() : 0);
        if (req.getShowOnHome() != null) item.setShowOnHome(req.getShowOnHome());
        if (req.getActive() != null) item.setActive(req.getActive());
        return galleryItemRepository.save(item);
    }
}
