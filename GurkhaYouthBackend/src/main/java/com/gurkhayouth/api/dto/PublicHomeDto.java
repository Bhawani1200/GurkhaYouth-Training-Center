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
    private List<MarqueeItem> marqueeItems;
    private List<Program> programs;
    private List<WhyChooseUs> whyChooseUs;
    private PracticeDtos.PublicPracticeSetSummaryDto latestPracticeSet;
    private List<Notice> notices;
    private List<SuccessStory> successStories;
    private List<MediaAsset> galleryPreview;
    private List<Faq> faqs;
}
