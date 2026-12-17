package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.dto.MediaDtos;
import com.gurkhayouth.api.entity.MediaAsset;
import com.gurkhayouth.api.service.MediaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/media")
@RequiredArgsConstructor
public class AdminMediaController {

    private final MediaService mediaService;

    @GetMapping
    public ApiResponse<List<MediaAsset>> listMedia(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String q
    ) {
        return ApiResponse.ok(mediaService.search(category, q));
    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ApiResponse<MediaAsset> uploadFile(
            @RequestPart("file") MultipartFile file,
            @RequestParam(required = false) String title,
            @RequestParam(defaultValue = "Gallery") String category,
            @RequestParam(required = false) String description,
            @RequestParam(required = false) String categoryLabel,
            @RequestParam(required = false) String captionTitle,
            @RequestParam(required = false) String locationOrBatch,
            @RequestParam(defaultValue = "false") boolean showOnHome,
            @RequestParam(defaultValue = "0") Integer displayOrder
    ) {
        return ApiResponse.ok("File uploaded successfully",
                mediaService.uploadLocalFile(file, title, category, description,
                        categoryLabel, captionTitle, locationOrBatch, showOnHome, displayOrder));
    }

    @PostMapping("/drive-link")
    public ApiResponse<MediaAsset> addDriveLink(@Valid @RequestBody MediaDtos.GoogleDriveMediaRequest req) {
        return ApiResponse.ok("Google Drive asset added", mediaService.createGoogleDriveAsset(req));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteMedia(@PathVariable Long id) {
        mediaService.delete(id);
        return ApiResponse.ok("Media asset deleted", null);
    }
}
