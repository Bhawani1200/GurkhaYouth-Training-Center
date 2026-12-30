package com.gurkhayouth.api.dto;

import com.gurkhayouth.api.entity.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PublicHomeDto {
    private SiteSettings settings;
    private List<HeroSlide> heroSlides;
    private List<HighlightPillar> highlights;
    private List<ServiceItem> services;
    private List<PracticeTrackCardDto> practiceTracks;
    private List<GalleryItem> galleryHighlights;
    private List<SuccessStory> successStories;
    private List<Testimonial> testimonials;
    // Also retain supporting lists for inner pages/compat
    private List<MarqueeItem> marqueeItems;
    private List<Program> programs;
    private List<WhyChooseUs> whyChooseUs;
    private PracticeDtos.PublicPracticeSetSummaryDto latestPracticeSet;
    private List<Notice> notices;
    private List<GalleryItem> galleryPreview;
    private List<Faq> faqs;

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class SampleQuestionDto {
        private String questionText;
        private List<String> options;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class PracticeTrackCardDto {
        private String trackCode;
        private String trackBadge;
        private String title;
        private String description;
        private String latestSetSlug;
        private SampleQuestionDto sampleQuestion;
    }
}
