package com.gurkhayouth.api.dto;

import com.gurkhayouth.api.entity.Inquiry;
import com.gurkhayouth.api.entity.MediaAsset;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardDto {
    private long totalPrograms;
    private long activeBatches;
    private long publishedPracticeSets;
    private long totalInquiries;
    private long unreadInquiries;
    private long successStories;
    private long mediaFiles;
    private List<Inquiry> recentInquiries;
    private List<MediaAsset> recentUploads;
}
