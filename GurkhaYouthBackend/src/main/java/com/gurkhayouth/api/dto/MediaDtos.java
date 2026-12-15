package com.gurkhayouth.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

public class MediaDtos {

    @Data
    public static class GoogleDriveMediaRequest {
        @NotBlank
        @Size(max = 180)
        private String title;

        @NotBlank
        @Size(max = 60)
        private String category;

        @NotBlank
        @Size(max = 600)
        private String fileUrl;

        private String mimeType;
        private String description;
    }
}
