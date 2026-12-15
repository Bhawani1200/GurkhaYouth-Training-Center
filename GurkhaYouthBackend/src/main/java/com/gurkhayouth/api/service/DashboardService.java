package com.gurkhayouth.api.service;

import com.gurkhayouth.api.dto.DashboardDto;
import com.gurkhayouth.api.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ProgramRepository programRepository;
    private final PracticeSetRepository practiceSetRepository;
    private final InquiryRepository inquiryRepository;
    private final SuccessStoryRepository successStoryRepository;
    private final MediaAssetRepository mediaAssetRepository;

    public DashboardDto getDashboard() {
        return DashboardDto.builder()
                .totalPrograms(programRepository.countByArchivedFalse())
                .activeBatches(programRepository.countByArchivedFalseAndBatchStatus("ONGOING"))
                .publishedPracticeSets(practiceSetRepository.countByStatus("PUBLISHED"))
                .totalInquiries(inquiryRepository.count())
                .unreadInquiries(inquiryRepository.countByStatus("NEW"))
                .successStories(successStoryRepository.countByActiveTrue())
                .mediaFiles(mediaAssetRepository.count())
                .recentInquiries(inquiryRepository.findTop8ByOrderByCreatedAtDesc())
                .recentUploads(mediaAssetRepository.findTop8ByOrderByCreatedAtDesc())
                .build();
    }
}
