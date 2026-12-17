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

        private String categoryLabel;
        private String captionTitle;
        private String locationOrBatch;
        private boolean showOnHome = false;
        private Integer displayOrder = 0;

        @NotBlank
        @Size(max = 600)
        private String fileUrl;

        private String mimeType;
        private String description;
    }
}
