package com.gurkhayouth.api.service;

import com.gurkhayouth.api.common.HtmlSanitizerService;
import com.gurkhayouth.api.common.ResourceNotFoundException;
import com.gurkhayouth.api.dto.ContentDtos;
import com.gurkhayouth.api.entity.*;
import com.gurkhayouth.api.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ContentService {

    private final HeroSlideRepository heroSlideRepository;
    private final HighlightPillarRepository highlightPillarRepository;
    private final ServiceItemRepository serviceItemRepository;
    private final TestimonialRepository testimonialRepository;
    private final MarqueeItemRepository marqueeItemRepository;
    private final ProgramRepository programRepository;
    private final TrainingPackageRepository packageRepository;
    private final WhyChooseUsRepository whyChooseUsRepository;
    private final InstructorRepository instructorRepository;
    private final SuccessStoryRepository successStoryRepository;
    private final NoticeRepository noticeRepository;
    private final FaqRepository faqRepository;
    private final HtmlSanitizerService htmlSanitizer;

    // ==================== HERO SLIDES ====================
    public List<HeroSlide> listActiveHeroSlides() { return heroSlideRepository.findByActiveTrueOrderByDisplayOrderAsc(); }
    public List<HeroSlide> listAllHeroSlides() { return heroSlideRepository.findAllByOrderByDisplayOrderAsc(); }

    @Transactional
    public HeroSlide saveHeroSlide(Long id, ContentDtos.HeroSlideRequest req) {
        HeroSlide slide = id != null
                ? heroSlideRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Hero slide not found"))
                : new HeroSlide();
        slide.setEyebrowLabel(req.getEyebrowLabel() != null && !req.getEyebrowLabel().isBlank() ? req.getEyebrowLabel() : "00 / THE PREPARATION HUB");
        slide.setTitle(req.getTitle());
        slide.setSubtitle(req.getSubtitle());
        slide.setCaption(req.getCaption());
        slide.setImageUrl(req.getImageUrl());
        slide.setCtaText(req.getCtaText());
        slide.setCtaLink(req.getCtaLink());
        slide.setSecondaryCtaText(req.getSecondaryCtaText());
        slide.setSecondaryCtaLink(req.getSecondaryCtaLink());
        slide.setDisplayOrder(req.getDisplayOrder() != null ? req.getDisplayOrder() : 0);
        slide.setActive(req.isActive());
        return heroSlideRepository.save(slide);
    }

    @Transactional
    public void deleteHeroSlide(Long id) { heroSlideRepository.deleteById(id); }

    // ==================== SERVICES (01 / SERVICES) ====================
    public List<ServiceItem> listActiveServices() { return serviceItemRepository.findByActiveTrueOrderByDisplayOrderAsc(); }
    public List<ServiceItem> listAllServices() { return serviceItemRepository.findAllByOrderByDisplayOrderAsc(); }
    public ServiceItem getActiveServiceBySlug(String slug) {
        return serviceItemRepository.findBySlugAndActiveTrue(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Service not found"));
    }

    @Transactional
    public ServiceItem saveService(Long id, ContentDtos.ServiceItemRequest req) {
        ServiceItem svc = id != null
                ? serviceItemRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Service not found"))
                : new ServiceItem();
        svc.setTitle(req.getTitle().trim());
        String slug = toSlug(req.getSlug(), req.getTitle());
        if (id == null && serviceItemRepository.existsBySlug(slug)) {
            slug = slug + "-" + (System.currentTimeMillis() % 10000);
        }
        svc.setSlug(slug);
        svc.setIconName(req.getIconName() != null && !req.getIconName().isBlank() ? req.getIconName() : "book");
        svc.setShortDescription(req.getShortDescription());
        svc.setFullContentHtml(htmlSanitizer.sanitize(req.getFullContentHtml()));
        svc.setDisplayOrder(req.getDisplayOrder() != null ? req.getDisplayOrder() : 0);
        svc.setActive(req.isActive());
        return serviceItemRepository.save(svc);
    }

    @Transactional
    public void deleteService(Long id) { serviceItemRepository.deleteById(id); }

    // ==================== HIGHLIGHT PILLARS (3-Col Hero Strip) ====================
    public List<HighlightPillar> listActiveHighlightPillars() { return highlightPillarRepository.findByActiveTrueOrderByDisplayOrderAsc(); }
    public List<HighlightPillar> listAllHighlightPillars() { return highlightPillarRepository.findAllByOrderByDisplayOrderAsc(); }

    @Transactional
    public HighlightPillar saveHighlightPillar(Long id, ContentDtos.HighlightPillarRequest req) {
        HighlightPillar hp = id != null
                ? highlightPillarRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Highlight pillar not found"))
                : new HighlightPillar();
        hp.setTitle(req.getTitle());
        hp.setDescription(req.getDescription());
        hp.setIconName(req.getIconName() != null ? req.getIconName() : "shield");
        hp.setThemeVariant(req.getThemeVariant() != null ? req.getThemeVariant().toUpperCase() : "DARK");
        hp.setDisplayOrder(req.getDisplayOrder() != null ? req.getDisplayOrder() : 0);
        hp.setActive(req.isActive());
        return highlightPillarRepository.save(hp);
    }

    @Transactional
    public void deleteHighlightPillar(Long id) { highlightPillarRepository.deleteById(id); }

    // ==================== TESTIMONIALS (05 / TESTIMONIALS) ====================
    public List<Testimonial> listActiveTestimonials() { return testimonialRepository.findByActiveTrueOrderByCreatedAtDesc(); }
    public List<Testimonial> listAllTestimonials() { return testimonialRepository.findAllByOrderByCreatedAtDesc(); }

    @Transactional
    public Testimonial saveTestimonial(Long id, ContentDtos.TestimonialRequest req) {
        Testimonial t = id != null
                ? testimonialRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Testimonial not found"))
                : new Testimonial();
        String program = req.getSelectedProgram() != null && !req.getSelectedProgram().isBlank()
                ? req.getSelectedProgram().trim()
                : (req.getPreparationLabel() != null && !req.getPreparationLabel().isBlank()
                    ? req.getPreparationLabel().trim()
                    : "British Army (Brigade of Gurkhas)");
        String photo = req.getPhotoUrl() != null && !req.getPhotoUrl().isBlank()
                ? req.getPhotoUrl().trim()
                : req.getAvatarUrl();

        t.setQuoteText(req.getQuoteText().trim());
        t.setAuthorName(req.getAuthorName() != null ? req.getAuthorName().trim() : null);
        t.setPreparationLabel(program.toUpperCase());
        t.setSelectedProgram(program);
        t.setRoleOrSelectionTag(req.getRoleOrSelectionTag() != null && !req.getRoleOrSelectionTag().isBlank()
                ? req.getRoleOrSelectionTag().trim() : program);
        t.setBatchOrRank(req.getBatchOrRank() != null && !req.getBatchOrRank().isBlank()
                ? req.getBatchOrRank().trim() : null);
        t.setAvatarUrl(photo);
        t.setPhotoUrl(photo);
        t.setRating(req.getRating() != null ? req.getRating() : 5);
        t.setDisplayOrder(req.getDisplayOrder() != null ? req.getDisplayOrder() : 0);
        t.setFeatured(req.isFeatured());
        t.setActive(req.resolveActive());
        return testimonialRepository.save(t);
    }

    @Transactional
    public void deleteTestimonial(Long id) { testimonialRepository.deleteById(id); }

    // ==================== MARQUEE ITEMS ====================
    public List<MarqueeItem> listActiveMarqueeItems() { return marqueeItemRepository.findByActiveTrueOrderByDisplayOrderAsc(); }
    public List<MarqueeItem> listAllMarqueeItems() { return marqueeItemRepository.findAllByOrderByDisplayOrderAsc(); }

    @Transactional
    public MarqueeItem saveMarqueeItem(Long id, ContentDtos.MarqueeItemRequest req) {
        MarqueeItem item = id != null
                ? marqueeItemRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Marquee item not found"))
                : new MarqueeItem();
        item.setLabel(req.getLabel());
        item.setIconOrLogoUrl(req.getIconOrLogoUrl());
        item.setDisplayOrder(req.getDisplayOrder() != null ? req.getDisplayOrder() : 0);
        item.setActive(req.isActive());
        return marqueeItemRepository.save(item);
    }

    @Transactional
    public void deleteMarqueeItem(Long id) { marqueeItemRepository.deleteById(id); }

    // ==================== PROGRAMS ====================
    public List<Program> listPublicPrograms() { return programRepository.findByArchivedFalseOrderByDisplayOrderAscFeaturedDescCreatedAtDesc(); }
    public List<Program> listAllPrograms() { return programRepository.findAllByOrderByDisplayOrderAscCreatedAtDesc(); }

    public Program getPublicProgramBySlug(String slug) {
        return programRepository.findBySlugAndArchivedFalse(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Program not found"));
    }

    @Transactional
    public Program saveProgram(Long id, ContentDtos.ProgramRequest req) {
        Program p = id != null
                ? programRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Program not found"))
                : new Program();
        p.setTitle(req.getTitle().trim());
        String slug = toSlug(req.getSlug(), req.getTitle());
        if (id == null && programRepository.existsBySlug(slug)) {
            slug = slug + "-" + (System.currentTimeMillis() % 10000);
        }
        p.setSlug(slug);
        p.setTrack(req.getTrack());
        p.setCategory(req.getCategory());
        p.setBatchStatus(req.getBatchStatus());
        p.setShortDescription(req.getShortDescription());
        p.setFullDescription(htmlSanitizer.sanitize(req.getFullDescription()));
        p.setDuration(req.getDuration());
        p.setFeeLabel(req.getFeeLabel());
        p.setThumbnailUrl(req.getThumbnailUrl());
        p.setIconName(req.getIconName() != null && !req.getIconName().isBlank() ? req.getIconName() : "shield");
        p.setDisplayOrder(req.getDisplayOrder() != null ? req.getDisplayOrder() : 0);
        p.setFeatured(req.isFeatured());
        p.setArchived(req.isArchived());
        return programRepository.save(p);
    }

    @Transactional
    public void deleteProgram(Long id) { programRepository.deleteById(id); }

    // ==================== PACKAGES ====================
    public List<TrainingPackage> listActivePackages() { return packageRepository.findByActiveTrueOrderByDisplayOrderAsc(); }
    public List<TrainingPackage> listAllPackages() { return packageRepository.findAllByOrderByDisplayOrderAsc(); }

    @Transactional
    public TrainingPackage savePackage(Long id, ContentDtos.PackageRequest req) {
        TrainingPackage pkg = id != null
                ? packageRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Package not found"))
                : new TrainingPackage();
        pkg.setName(req.getName());
        pkg.setBadge(req.getBadge());
        pkg.setPriceLabel(req.getPriceLabel());
        pkg.setDurationLabel(req.getDurationLabel());
        pkg.setDescription(req.getDescription());
        pkg.setFeaturesJson(req.getFeaturesJson() != null ? req.getFeaturesJson() : "[]");
        pkg.setPopular(req.isPopular());
        pkg.setDisplayOrder(req.getDisplayOrder() != null ? req.getDisplayOrder() : 0);
        pkg.setActive(req.isActive());
        return packageRepository.save(pkg);
    }

    @Transactional
    public void deletePackage(Long id) { packageRepository.deleteById(id); }

    // ==================== WHY CHOOSE US ====================
    public List<WhyChooseUs> listActiveWhyChooseUs() { return whyChooseUsRepository.findByActiveTrueOrderByDisplayOrderAsc(); }
    public List<WhyChooseUs> listAllWhyChooseUs() { return whyChooseUsRepository.findAllByOrderByDisplayOrderAsc(); }

    @Transactional
    public WhyChooseUs saveWhyChooseUs(Long id, ContentDtos.WhyChooseUsRequest req) {
        WhyChooseUs w = id != null
                ? whyChooseUsRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Item not found"))
                : new WhyChooseUs();
        w.setTitle(req.getTitle());
        w.setDescription(req.getDescription());
        w.setIconName(req.getIconName() != null ? req.getIconName() : "shield");
        w.setDisplayOrder(req.getDisplayOrder() != null ? req.getDisplayOrder() : 0);
        w.setActive(req.isActive());
        return whyChooseUsRepository.save(w);
    }

    @Transactional
    public void deleteWhyChooseUs(Long id) { whyChooseUsRepository.deleteById(id); }

    // ==================== INSTRUCTORS ====================
    public List<Instructor> listActiveInstructors() { return instructorRepository.findByActiveTrueOrderByDisplayOrderAsc(); }
    public List<Instructor> listAllInstructors() { return instructorRepository.findAllByOrderByDisplayOrderAsc(); }

    @Transactional
    public Instructor saveInstructor(Long id, ContentDtos.InstructorRequest req) {
        Instructor ins = id != null
                ? instructorRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Instructor not found"))
                : new Instructor();
        ins.setFullName(req.getFullName());
        ins.setRankOrRole(req.getRankOrRole());
        ins.setBio(req.getBio());
        ins.setPhotoUrl(req.getPhotoUrl());
        ins.setExperienceYears(req.getExperienceYears() != null ? req.getExperienceYears() : 5);
        ins.setDisplayOrder(req.getDisplayOrder() != null ? req.getDisplayOrder() : 0);
        ins.setActive(req.isActive());
        return instructorRepository.save(ins);
    }

    @Transactional
    public void deleteInstructor(Long id) { instructorRepository.deleteById(id); }

    // ==================== SUCCESS STORIES ====================
    public List<SuccessStory> listActiveSuccessStories() { return successStoryRepository.findByActiveTrueOrderByDisplayOrderAscFeaturedDescCreatedAtDesc(); }
    public List<SuccessStory> listAllSuccessStories() { return successStoryRepository.findAllByOrderByDisplayOrderAscCreatedAtDesc(); }

    @Transactional
    public SuccessStory saveSuccessStory(Long id, ContentDtos.SuccessStoryRequest req) {
        SuccessStory s = id != null
                ? successStoryRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Success story not found"))
                : new SuccessStory();
        s.setPathwayTag(req.getPathwayTag() != null && !req.getPathwayTag().isBlank() ? req.getPathwayTag().toUpperCase() : "BRITISH ARMY PATHWAY");
        s.setStoryNumber(req.getStoryNumber() != null && !req.getStoryNumber().isBlank() ? req.getStoryNumber() : "01");
        s.setTitle(req.getTitle());
        s.setNarrative(req.getNarrative());
        s.setTakeaway(req.getTakeaway());
        s.setDisplayOrder(req.getDisplayOrder() != null ? req.getDisplayOrder() : 0);
        s.setPersonName(req.getPersonName() != null && !req.getPersonName().isBlank() ? req.getPersonName() : req.getTitle());
        s.setRoleTag(req.getRoleTag() != null && !req.getRoleTag().isBlank() ? req.getRoleTag() : s.getPathwayTag());
        s.setSelectionYear(req.getSelectionYear());
        s.setTrack(req.getTrack() != null ? req.getTrack() : "BRITISH_ARMY");
        s.setRating(req.getRating() != null ? req.getRating() : 5);
        s.setTestimonial(req.getTestimonial() != null && !req.getTestimonial().isBlank() ? req.getTestimonial() : req.getNarrative());
        s.setPhotoUrl(req.getPhotoUrl());
        s.setFeatured(req.isFeatured());
        s.setActive(req.isActive());
        return successStoryRepository.save(s);
    }

    @Transactional
    public void deleteSuccessStory(Long id) { successStoryRepository.deleteById(id); }

    // ==================== NOTICES ====================
    public List<Notice> listPublishedNotices() { return noticeRepository.findByStatusOrderByPublishedAtDesc("PUBLISHED"); }
    public List<Notice> listAllNotices() { return noticeRepository.findAllByOrderByPublishedAtDesc(); }

    public Notice getPublishedNoticeBySlug(String slug) {
        return noticeRepository.findBySlugAndStatus(slug, "PUBLISHED")
                .orElseThrow(() -> new ResourceNotFoundException("Notice not found"));
    }

    @Transactional
    public Notice saveNotice(Long id, ContentDtos.NoticeRequest req) {
        Notice n = id != null
                ? noticeRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Notice not found"))
                : new Notice();
        n.setTitle(req.getTitle().trim());
        String slug = toSlug(req.getSlug(), req.getTitle());
        if (id == null && noticeRepository.existsBySlug(slug)) {
            slug = slug + "-" + (System.currentTimeMillis() % 10000);
        }
        n.setSlug(slug);
        n.setCategory(req.getCategory());
        n.setExcerpt(req.getExcerpt());
        n.setContentHtml(htmlSanitizer.sanitize(req.getContentHtml()));
        n.setThumbnailUrl(req.getThumbnailUrl());
        n.setAttachmentUrl(req.getAttachmentUrl());
        n.setPublishedAt(req.getPublishedAt() != null ? req.getPublishedAt() : Instant.now());
        n.setAuthorName(req.getAuthorName() != null && !req.getAuthorName().isBlank() ? req.getAuthorName() : "Admin");
        n.setStatus(req.getStatus() != null ? req.getStatus() : "PUBLISHED");
        return noticeRepository.save(n);
    }

    @Transactional
    public void deleteNotice(Long id) { noticeRepository.deleteById(id); }

    // ==================== FAQS ====================
    public List<Faq> listActiveFaqs() { return faqRepository.findByActiveTrueOrderByDisplayOrderAsc(); }
    public List<Faq> listAllFaqs() { return faqRepository.findAllByOrderByCategoryAscDisplayOrderAsc(); }

    @Transactional
    public Faq saveFaq(Long id, ContentDtos.FaqRequest req) {
        Faq f = id != null
                ? faqRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("FAQ not found"))
                : new Faq();
        f.setCategory(req.getCategory());
        f.setQuestion(req.getQuestion());
        f.setAnswer(req.getAnswer());
        f.setDisplayOrder(req.getDisplayOrder() != null ? req.getDisplayOrder() : 0);
        f.setActive(req.isActive());
        return faqRepository.save(f);
    }

    @Transactional
    public void deleteFaq(Long id) { faqRepository.deleteById(id); }

    private String toSlug(String slug, String title) {
        String source = (slug != null && !slug.isBlank()) ? slug : title;
        return source.toLowerCase()
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("(^-|-$)", "");
    }
}
