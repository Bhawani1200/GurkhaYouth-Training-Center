package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.dto.InquiryDtos;
import com.gurkhayouth.api.dto.PracticeDtos;
import com.gurkhayouth.api.dto.PublicHomeDto;
import com.gurkhayouth.api.entity.*;
import com.gurkhayouth.api.repository.GalleryItemRepository;
import com.gurkhayouth.api.service.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/public")
@RequiredArgsConstructor
public class PublicController {

    private final SiteSettingsService siteSettingsService;
    private final ContentService contentService;
    private final PracticeService practiceService;
    private final InquiryService inquiryService;
    private final MediaService mediaService;
    private final GalleryItemRepository galleryItemRepository;

    @GetMapping("/home")
    public ApiResponse<PublicHomeDto> getHomeData() {
        List<Notice> notices = contentService.listPublishedNotices();
        List<GalleryItem> gallery = galleryItemRepository.findByActiveTrueOrderBySortOrderAscCreatedAtDesc();
        List<GalleryItem> highlights = galleryItemRepository.findByActiveTrueAndShowOnHomeTrueOrderBySortOrderAscCreatedAtDesc();
        if (highlights.isEmpty()) highlights = gallery;
        if (highlights.size() > 6) highlights = highlights.subList(0, 6);
        List<ServiceItem> services = contentService.listActiveServices();
        List<SuccessStory> stories = contentService.listActiveSuccessStories();
        List<Testimonial> testimonials = contentService.listActiveTestimonials();

        PublicHomeDto dto = PublicHomeDto.builder()
                .settings(siteSettingsService.getSettings())
                .heroSlides(contentService.listActiveHeroSlides())
                .highlights(contentService.listActiveHighlightPillars())
                .services(services.size() > 3 ? services.subList(0, 3) : services)
                .practiceTracks(practiceService.buildHomepagePracticeTracks())
                .galleryHighlights(highlights)
                .successStories(stories.size() > 3 ? stories.subList(0, 3) : stories)
                .testimonials(testimonials)
                .marqueeItems(contentService.listActiveMarqueeItems())
                .programs(contentService.listPublicPrograms())
                .whyChooseUs(contentService.listActiveWhyChooseUs())
                .latestPracticeSet(practiceService.getLatestPublishedSet())
                .notices(notices.size() > 3 ? notices.subList(0, 3) : notices)
                .galleryPreview(gallery.size() > 10 ? gallery.subList(0, 10) : gallery)
                .faqs(contentService.listActiveFaqs())
                .build();
        return ApiResponse.ok(dto);
    }

    @GetMapping("/services")
    public ApiResponse<List<ServiceItem>> listServices() {
        return ApiResponse.ok(contentService.listActiveServices());
    }

    @GetMapping("/services/{slug}")
    public ApiResponse<ServiceItem> getService(@PathVariable String slug) {
        return ApiResponse.ok(contentService.getActiveServiceBySlug(slug));
    }

    @GetMapping("/testimonials")
    public ApiResponse<List<Testimonial>> listTestimonials() {
        return ApiResponse.ok(contentService.listActiveTestimonials());
    }

    @GetMapping("/settings")
    public ApiResponse<SiteSettings> getSettings() {
        return ApiResponse.ok(siteSettingsService.getSettings());
    }

    @GetMapping("/programs")
    public ApiResponse<List<Program>> listPrograms() {
        return ApiResponse.ok(contentService.listPublicPrograms());
    }

    @GetMapping("/programs/{slug}")
    public ApiResponse<Program> getProgram(@PathVariable String slug) {
        return ApiResponse.ok(contentService.getPublicProgramBySlug(slug));
    }

    @GetMapping("/packages")
    public ApiResponse<List<TrainingPackage>> listPackages() {
        return ApiResponse.ok(contentService.listActivePackages());
    }

    @GetMapping("/instructors")
    public ApiResponse<List<Instructor>> listInstructors() {
        return ApiResponse.ok(contentService.listActiveInstructors());
    }

    @GetMapping("/notices")
    public ApiResponse<List<Notice>> listNotices() {
        return ApiResponse.ok(contentService.listPublishedNotices());
    }

    @GetMapping("/notices/{slug}")
    public ApiResponse<Notice> getNotice(@PathVariable String slug) {
        return ApiResponse.ok(contentService.getPublishedNoticeBySlug(slug));
    }

    @GetMapping("/success-stories")
    public ApiResponse<List<SuccessStory>> listSuccessStories() {
        return ApiResponse.ok(contentService.listActiveSuccessStories());
    }

    @GetMapping("/gallery")
    public ApiResponse<List<GalleryItem>> listGallery(@RequestParam(required = false) String category) {
        if (category != null && !category.isBlank() && !"ALL".equalsIgnoreCase(category)) {
            return ApiResponse.ok(galleryItemRepository.findByActiveTrueAndCategoryIgnoreCaseOrderBySortOrderAscCreatedAtDesc(category.trim()));
        }
        return ApiResponse.ok(galleryItemRepository.findByActiveTrueOrderBySortOrderAscCreatedAtDesc());
    }

    @GetMapping("/faqs")
    public ApiResponse<List<Faq>> listFaqs() {
        return ApiResponse.ok(contentService.listActiveFaqs());
    }

    @GetMapping("/practice")
    public ApiResponse<List<PracticeDtos.PublicPracticeSetSummaryDto>> listPracticeSets(
            @RequestParam(required = false) String track,
            @RequestParam(required = false) String category
    ) {
        return ApiResponse.ok(practiceService.listPublishedSets(track, category));
    }

    @GetMapping("/practice/{slug}")
    public ApiResponse<PracticeDtos.PublicPracticeSetDetailDto> getPracticeSet(@PathVariable String slug) {
        return ApiResponse.ok(practiceService.getPublishedSetBySlug(slug));
    }

    @PostMapping("/inquiries")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<Inquiry> submitInquiry(@Valid @RequestBody InquiryDtos.PublicInquiryRequest request) {
        Inquiry saved = inquiryService.submitPublicInquiry(request);
        return ApiResponse.ok("Thank you! Your inquiry has been received. Our team will contact you shortly.", saved);
    }
}
