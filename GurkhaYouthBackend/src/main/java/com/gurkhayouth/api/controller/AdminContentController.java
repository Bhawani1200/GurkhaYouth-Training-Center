package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.dto.ContentDtos;
import com.gurkhayouth.api.entity.*;
import com.gurkhayouth.api.service.ContentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
public class AdminContentController {

    private final ContentService contentService;

    // ---- Hero Slides ----
    @GetMapping("/hero-slides")
    public ApiResponse<List<HeroSlide>> listHeroSlides() { return ApiResponse.ok(contentService.listAllHeroSlides()); }
    @PostMapping("/hero-slides")
    public ApiResponse<HeroSlide> createHeroSlide(@Valid @RequestBody ContentDtos.HeroSlideRequest req) {
        return ApiResponse.ok("Hero slide created", contentService.saveHeroSlide(null, req));
    }
    @PutMapping("/hero-slides/{id}")
    public ApiResponse<HeroSlide> updateHeroSlide(@PathVariable Long id, @Valid @RequestBody ContentDtos.HeroSlideRequest req) {
        return ApiResponse.ok("Hero slide updated", contentService.saveHeroSlide(id, req));
    }
    @DeleteMapping("/hero-slides/{id}")
    public ApiResponse<Void> deleteHeroSlide(@PathVariable Long id) {
        contentService.deleteHeroSlide(id);
        return ApiResponse.ok("Hero slide deleted", null);
    }

    // ---- Services (01 / SERVICES) ----
    @GetMapping("/services")
    public ApiResponse<List<ServiceItem>> listServices() { return ApiResponse.ok(contentService.listAllServices()); }
    @PostMapping("/services")
    public ApiResponse<ServiceItem> createService(@Valid @RequestBody ContentDtos.ServiceItemRequest req) {
        return ApiResponse.ok("Service created", contentService.saveService(null, req));
    }
    @PutMapping("/services/{id}")
    public ApiResponse<ServiceItem> updateService(@PathVariable Long id, @Valid @RequestBody ContentDtos.ServiceItemRequest req) {
        return ApiResponse.ok("Service updated", contentService.saveService(id, req));
    }
    @DeleteMapping("/services/{id}")
    public ApiResponse<Void> deleteService(@PathVariable Long id) {
        contentService.deleteService(id);
        return ApiResponse.ok("Service deleted", null);
    }

    // ---- Highlight Pillars (3-Col Hero Strip) ----
    @GetMapping("/highlight-pillars")
    public ApiResponse<List<HighlightPillar>> listHighlightPillars() { return ApiResponse.ok(contentService.listAllHighlightPillars()); }
    @PostMapping("/highlight-pillars")
    public ApiResponse<HighlightPillar> createHighlightPillar(@Valid @RequestBody ContentDtos.HighlightPillarRequest req) {
        return ApiResponse.ok("Highlight pillar created", contentService.saveHighlightPillar(null, req));
    }
    @PutMapping("/highlight-pillars/{id}")
    public ApiResponse<HighlightPillar> updateHighlightPillar(@PathVariable Long id, @Valid @RequestBody ContentDtos.HighlightPillarRequest req) {
        return ApiResponse.ok("Highlight pillar updated", contentService.saveHighlightPillar(id, req));
    }
    @DeleteMapping("/highlight-pillars/{id}")
    public ApiResponse<Void> deleteHighlightPillar(@PathVariable Long id) {
        contentService.deleteHighlightPillar(id);
        return ApiResponse.ok("Highlight pillar deleted", null);
    }

    // ---- Testimonials (05 / TESTIMONIALS) ----
    @GetMapping("/testimonials")
    public ApiResponse<List<Testimonial>> listTestimonials() { return ApiResponse.ok(contentService.listAllTestimonials()); }
    @PostMapping("/testimonials")
    public ApiResponse<Testimonial> createTestimonial(@Valid @RequestBody ContentDtos.TestimonialRequest req) {
        return ApiResponse.ok("Testimonial created", contentService.saveTestimonial(null, req));
    }
    @PutMapping("/testimonials/{id}")
    public ApiResponse<Testimonial> updateTestimonial(@PathVariable Long id, @Valid @RequestBody ContentDtos.TestimonialRequest req) {
        return ApiResponse.ok("Testimonial updated", contentService.saveTestimonial(id, req));
    }
    @DeleteMapping("/testimonials/{id}")
    public ApiResponse<Void> deleteTestimonial(@PathVariable Long id) {
        contentService.deleteTestimonial(id);
        return ApiResponse.ok("Testimonial deleted", null);
    }

    // ---- Marquee Items ----
    @GetMapping("/marquee-items")
    public ApiResponse<List<MarqueeItem>> listMarqueeItems() { return ApiResponse.ok(contentService.listAllMarqueeItems()); }
    @PostMapping("/marquee-items")
    public ApiResponse<MarqueeItem> createMarqueeItem(@Valid @RequestBody ContentDtos.MarqueeItemRequest req) {
        return ApiResponse.ok("Marquee item created", contentService.saveMarqueeItem(null, req));
    }
    @PutMapping("/marquee-items/{id}")
    public ApiResponse<MarqueeItem> updateMarqueeItem(@PathVariable Long id, @Valid @RequestBody ContentDtos.MarqueeItemRequest req) {
        return ApiResponse.ok("Marquee item updated", contentService.saveMarqueeItem(id, req));
    }
    @DeleteMapping("/marquee-items/{id}")
    public ApiResponse<Void> deleteMarqueeItem(@PathVariable Long id) {
        contentService.deleteMarqueeItem(id);
        return ApiResponse.ok("Marquee item deleted", null);
    }

    // ---- Programs ----
    @GetMapping("/programs")
    public ApiResponse<List<Program>> listPrograms() { return ApiResponse.ok(contentService.listAllPrograms()); }
    @PostMapping("/programs")
    public ApiResponse<Program> createProgram(@Valid @RequestBody ContentDtos.ProgramRequest req) {
        return ApiResponse.ok("Program created", contentService.saveProgram(null, req));
    }
    @PutMapping("/programs/{id}")
    public ApiResponse<Program> updateProgram(@PathVariable Long id, @Valid @RequestBody ContentDtos.ProgramRequest req) {
        return ApiResponse.ok("Program updated", contentService.saveProgram(id, req));
    }
    @DeleteMapping("/programs/{id}")
    public ApiResponse<Void> deleteProgram(@PathVariable Long id) {
        contentService.deleteProgram(id);
        return ApiResponse.ok("Program deleted", null);
    }

    // ---- Packages ----
    @GetMapping("/packages")
    public ApiResponse<List<TrainingPackage>> listPackages() { return ApiResponse.ok(contentService.listAllPackages()); }
    @PostMapping("/packages")
    public ApiResponse<TrainingPackage> createPackage(@Valid @RequestBody ContentDtos.PackageRequest req) {
        return ApiResponse.ok("Package created", contentService.savePackage(null, req));
    }
    @PutMapping("/packages/{id}")
    public ApiResponse<TrainingPackage> updatePackage(@PathVariable Long id, @Valid @RequestBody ContentDtos.PackageRequest req) {
        return ApiResponse.ok("Package updated", contentService.savePackage(id, req));
    }
    @DeleteMapping("/packages/{id}")
    public ApiResponse<Void> deletePackage(@PathVariable Long id) {
        contentService.deletePackage(id);
        return ApiResponse.ok("Package deleted", null);
    }

    // ---- Why Choose Us ----
    @GetMapping("/why-choose-us")
    public ApiResponse<List<WhyChooseUs>> listWhyChooseUs() { return ApiResponse.ok(contentService.listAllWhyChooseUs()); }
    @PostMapping("/why-choose-us")
    public ApiResponse<WhyChooseUs> createWhyChooseUs(@Valid @RequestBody ContentDtos.WhyChooseUsRequest req) {
        return ApiResponse.ok("Item created", contentService.saveWhyChooseUs(null, req));
    }
    @PutMapping("/why-choose-us/{id}")
    public ApiResponse<WhyChooseUs> updateWhyChooseUs(@PathVariable Long id, @Valid @RequestBody ContentDtos.WhyChooseUsRequest req) {
        return ApiResponse.ok("Item updated", contentService.saveWhyChooseUs(id, req));
    }
    @DeleteMapping("/why-choose-us/{id}")
    public ApiResponse<Void> deleteWhyChooseUs(@PathVariable Long id) {
        contentService.deleteWhyChooseUs(id);
        return ApiResponse.ok("Item deleted", null);
    }

    // ---- Instructors ----
    @GetMapping("/instructors")
    public ApiResponse<List<Instructor>> listInstructors() { return ApiResponse.ok(contentService.listAllInstructors()); }
    @PostMapping("/instructors")
    public ApiResponse<Instructor> createInstructor(@Valid @RequestBody ContentDtos.InstructorRequest req) {
        return ApiResponse.ok("Instructor created", contentService.saveInstructor(null, req));
    }
    @PutMapping("/instructors/{id}")
    public ApiResponse<Instructor> updateInstructor(@PathVariable Long id, @Valid @RequestBody ContentDtos.InstructorRequest req) {
        return ApiResponse.ok("Instructor updated", contentService.saveInstructor(id, req));
    }
    @DeleteMapping("/instructors/{id}")
    public ApiResponse<Void> deleteInstructor(@PathVariable Long id) {
        contentService.deleteInstructor(id);
        return ApiResponse.ok("Instructor deleted", null);
    }

    // ---- Success Stories ----
    @GetMapping("/success-stories")
    public ApiResponse<List<SuccessStory>> listSuccessStories() { return ApiResponse.ok(contentService.listAllSuccessStories()); }
    @PostMapping("/success-stories")
    public ApiResponse<SuccessStory> createSuccessStory(@Valid @RequestBody ContentDtos.SuccessStoryRequest req) {
        return ApiResponse.ok("Success story created", contentService.saveSuccessStory(null, req));
    }
    @PutMapping("/success-stories/{id}")
    public ApiResponse<SuccessStory> updateSuccessStory(@PathVariable Long id, @Valid @RequestBody ContentDtos.SuccessStoryRequest req) {
        return ApiResponse.ok("Success story updated", contentService.saveSuccessStory(id, req));
    }
    @DeleteMapping("/success-stories/{id}")
    public ApiResponse<Void> deleteSuccessStory(@PathVariable Long id) {
        contentService.deleteSuccessStory(id);
        return ApiResponse.ok("Success story deleted", null);
    }

    // ---- Notices ----
    @GetMapping("/notices")
    public ApiResponse<List<Notice>> listNotices() { return ApiResponse.ok(contentService.listAllNotices()); }
    @PostMapping("/notices")
    public ApiResponse<Notice> createNotice(@Valid @RequestBody ContentDtos.NoticeRequest req) {
        return ApiResponse.ok("Notice created", contentService.saveNotice(null, req));
    }
    @PutMapping("/notices/{id}")
    public ApiResponse<Notice> updateNotice(@PathVariable Long id, @Valid @RequestBody ContentDtos.NoticeRequest req) {
        return ApiResponse.ok("Notice updated", contentService.saveNotice(id, req));
    }
    @DeleteMapping("/notices/{id}")
    public ApiResponse<Void> deleteNotice(@PathVariable Long id) {
        contentService.deleteNotice(id);
        return ApiResponse.ok("Notice deleted", null);
    }

    // ---- FAQs ----
    @GetMapping("/faqs")
    public ApiResponse<List<Faq>> listFaqs() { return ApiResponse.ok(contentService.listAllFaqs()); }
    @PostMapping("/faqs")
    public ApiResponse<Faq> createFaq(@Valid @RequestBody ContentDtos.FaqRequest req) {
        return ApiResponse.ok("FAQ created", contentService.saveFaq(null, req));
    }
    @PutMapping("/faqs/{id}")
    public ApiResponse<Faq> updateFaq(@PathVariable Long id, @Valid @RequestBody ContentDtos.FaqRequest req) {
        return ApiResponse.ok("FAQ updated", contentService.saveFaq(id, req));
    }
    @DeleteMapping("/faqs/{id}")
    public ApiResponse<Void> deleteFaq(@PathVariable Long id) {
        contentService.deleteFaq(id);
        return ApiResponse.ok("FAQ deleted", null);
    }
}
