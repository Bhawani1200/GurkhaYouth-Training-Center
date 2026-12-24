package com.gurkhayouth.api.service;

import com.gurkhayouth.api.common.HtmlSanitizerService;
import com.gurkhayouth.api.common.ResourceNotFoundException;
import com.gurkhayouth.api.dto.HumDashDtos;
import com.gurkhayouth.api.entity.*;
import com.gurkhayouth.api.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.*;

@Service
@RequiredArgsConstructor
public class HumDashService {

    private final MemberRepository memberRepository;
    private final InquiryRepository inquiryRepository;
    private final StudyResourceRepository studyResourceRepository;
    private final SiteContentBlockRepository contentBlockRepository;
    private final NoticeRepository noticeRepository;
    private final WeeklyPaperRepository weeklyPaperRepository;
    private final RecruitProgressService progressService;
    private final HtmlSanitizerService sanitizer;

    @Transactional(readOnly = true)
    public HumDashDtos.DashboardSummaryDto getDashboardSummary() {
        long activeMembers = memberRepository.countByStatus("ACTIVE");
        long unreadMessages = inquiryRepository.countByReadFalse();
        long totalDownloads = studyResourceRepository.findAll().stream()
                .mapToLong(r -> r.getDownloadCount() == null ? 0 : r.getDownloadCount())
                .sum();

        String currentMonth = YearMonth.now().toString();
        List<HumDashDtos.MonthlyMemberProgressDto> monthly = progressService.getMonthlySummary(currentMonth);
        List<HumDashDtos.MonthlyMemberProgressDto> withLogs = monthly.stream()
                .filter(m -> m.getWeeksLogged() > 0)
                .toList();
        int avgReadiness = withLogs.isEmpty() ? 0 : (int) Math.round(
                withLogs.stream().mapToInt(HumDashDtos.MonthlyMemberProgressDto::getOverallReadinessPct).average().orElse(0)
        );

        List<HumDashDtos.MonthlyMemberProgressDto> topRecruits = withLogs.stream()
                .sorted(Comparator.comparingInt(HumDashDtos.MonthlyMemberProgressDto::getOverallReadinessPct).reversed())
                .limit(5)
                .toList();

        List<HumDashDtos.ForceBreakdownDto> breakdown = List.of(
                new HumDashDtos.ForceBreakdownDto("British Army", memberRepository.countByTargetForce("BRITISH_ARMY")),
                new HumDashDtos.ForceBreakdownDto("Singapore Police", memberRepository.countByTargetForce("SINGAPORE_POLICE")),
                new HumDashDtos.ForceBreakdownDto("Nepal Army", memberRepository.countByTargetForce("NEPAL_ARMY"))
        );

        long totalInquiries = inquiryRepository.count();
        long enrolled = inquiryRepository.countByStatus("ENROLLED");
        YearMonth ym = YearMonth.now();
        List<HumDashDtos.TrendPointDto> trends = List.of(
                new HumDashDtos.TrendPointDto(ym.minusMonths(3).toString(), Math.max(4, totalInquiries / 4), Math.max(1, enrolled / 4)),
                new HumDashDtos.TrendPointDto(ym.minusMonths(2).toString(), Math.max(6, totalInquiries / 3), Math.max(2, enrolled / 3)),
                new HumDashDtos.TrendPointDto(ym.minusMonths(1).toString(), Math.max(8, totalInquiries / 2), Math.max(2, enrolled / 2)),
                new HumDashDtos.TrendPointDto(ym.toString(), totalInquiries, Math.max(activeMembers, enrolled))
        );

        List<Map<String, Object>> latestMsgs = inquiryRepository.findTop5ByOrderByCreatedAtDesc().stream()
                .map(i -> {
                    Map<String, Object> m = new LinkedHashMap<>();
                    m.put("id", i.getId());
                    m.put("fullName", i.getFullName());
                    m.put("phone", i.getPhone());
                    m.put("preferredTrack", i.getPreferredTrack());
                    m.put("selectedProgram", i.getSelectedProgram());
                    m.put("message", i.getMessage());
                    m.put("status", i.getStatus());
                    m.put("read", i.isRead());
                    m.put("createdAt", i.getCreatedAt());
                    return m;
                })
                .toList();

        return HumDashDtos.DashboardSummaryDto.builder()
                .activeMembers(activeMembers)
                .unreadMessages(unreadMessages)
                .avgMonthlyReadinessPct(avgReadiness)
                .totalPdfDownloads(totalDownloads)
                .publishedWeeklyPapers(weeklyPaperRepository.countByPublishedTrue())
                .trends(trends)
                .forceBreakdown(breakdown)
                .latestMessages(latestMsgs)
                .topRecruits(topRecruits)
                .build();
    }

    // ---- Members CRUD ----
    @Transactional(readOnly = true)
    public List<Member> listMembers(String targetForce, String status, String batchName, String bloodType, String gender, String q) {
        return memberRepository.searchAdvanced(targetForce, status, batchName, bloodType, gender, q);
    }

    @Transactional(readOnly = true)
    public HumDashDtos.MemberDetailDto getMemberDetail(Long id) {
        Member m = memberRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Member not found"));
        Double bmi = null;
        if (m.getHeightCm() != null && m.getHeightCm() > 0 && m.getWeightKg() != null && m.getWeightKg() > 0) {
            double h = m.getHeightCm() / 100.0;
            bmi = Math.round((m.getWeightKg() / (h * h)) * 10.0) / 10.0;
        }
        String month = YearMonth.now().toString();
        HumDashDtos.MonthlyMemberProgressDto latest = progressService.getMonthlySummary(month).stream()
                .filter(p -> p.getMemberId().equals(id))
                .findFirst()
                .orElse(null);
        HumDashDtos.MemberSummaryDto summary = HumDashDtos.MemberSummaryDto.builder()
                .id(m.getId())
                .fullName(m.getFullName())
                .address(m.getAddress())
                .district(m.getDistrict())
                .age(m.getAge())
                .gender(m.getGender())
                .bloodType(m.getBloodType())
                .targetForce(m.getTargetForce())
                .phone(m.getPhone())
                .email(m.getEmail())
                .emergencyContact(m.getEmergencyContact())
                .batchName(m.getBatchName())
                .heightCm(m.getHeightCm())
                .weightKg(m.getWeightKg())
                .status(m.getStatus())
                .joinedAt(m.getJoinedAt())
                .build();
        return HumDashDtos.MemberDetailDto.builder()
                .member(summary)
                .bmi(bmi)
                .latestProgress(latest)
                .build();
    }

    @Transactional
    public Member createMember(HumDashDtos.MemberRequest req) {
        Member m = Member.builder()
                .fullName(req.getFullName().trim())
                .age(req.getAge() == null ? 19 : req.getAge())
                .phone(req.getPhone().trim())
                .email(req.getEmail())
                .district(req.getDistrict())
                .address(req.getAddress())
                .gender(req.getGender() == null || req.getGender().isBlank() ? "MALE" : req.getGender().trim())
                .bloodType(req.getBloodType())
                .emergencyContact(req.getEmergencyContact())
                .targetForce(req.getTargetForce().trim())
                .batchName(req.getBatchName().trim())
                .heightCm(req.getHeightCm())
                .weightKg(req.getWeightKg())
                .status(req.getStatus() == null ? "ACTIVE" : req.getStatus().trim())
                .joinedAt(req.getJoinedAt() == null ? LocalDate.now() : req.getJoinedAt())
                .build();
        return memberRepository.save(m);
    }

    @Transactional
    public Member updateMember(Long id, HumDashDtos.MemberRequest req) {
        Member m = memberRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Member not found"));
        m.setFullName(req.getFullName().trim());
        if (req.getAge() != null) m.setAge(req.getAge());
        m.setPhone(req.getPhone().trim());
        m.setEmail(req.getEmail());
        m.setDistrict(req.getDistrict());
        m.setAddress(req.getAddress());
        if (req.getGender() != null && !req.getGender().isBlank()) m.setGender(req.getGender().trim());
        m.setBloodType(req.getBloodType());
        m.setEmergencyContact(req.getEmergencyContact());
        m.setTargetForce(req.getTargetForce().trim());
        m.setBatchName(req.getBatchName().trim());
        m.setHeightCm(req.getHeightCm());
        m.setWeightKg(req.getWeightKg());
        if (req.getStatus() != null) m.setStatus(req.getStatus().trim());
        if (req.getJoinedAt() != null) m.setJoinedAt(req.getJoinedAt());
        return memberRepository.save(m);
    }

    @Transactional
    public void deleteMember(Long id) {
        if (!memberRepository.existsById(id)) {
            throw new ResourceNotFoundException("Member not found");
        }
        memberRepository.deleteById(id);
    }

    // ---- Study Resources CRUD ----
    @Transactional(readOnly = true)
    public List<StudyResource> listResourcesPublic(String track, String category) {
        return studyResourceRepository.findPublicFiltered(track, category);
    }

    @Transactional(readOnly = true)
    public List<StudyResource> listResourcesAdmin() {
        return studyResourceRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public StudyResource createResource(HumDashDtos.StudyResourceRequest req) {
        StudyResource r = StudyResource.builder()
                .title(req.getTitle().trim())
                .description(req.getDescription())
                .track(req.getTrack())
                .category(req.getCategory())
                .fileUrl(req.getFileUrl().trim())
                .fileSizeLabel(req.getFileSizeLabel())
                .storageType(req.getStorageType())
                .active(req.isActive())
                .build();
        return studyResourceRepository.save(r);
    }

    @Transactional
    public StudyResource updateResource(Long id, HumDashDtos.StudyResourceRequest req) {
        StudyResource r = studyResourceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resource not found"));
        r.setTitle(req.getTitle().trim());
        r.setDescription(req.getDescription());
        r.setTrack(req.getTrack());
        r.setCategory(req.getCategory());
        r.setFileUrl(req.getFileUrl().trim());
        r.setFileSizeLabel(req.getFileSizeLabel());
        r.setStorageType(req.getStorageType());
        r.setActive(req.isActive());
        return studyResourceRepository.save(r);
    }

    @Transactional
    public void deleteResource(Long id) {
        studyResourceRepository.deleteById(id);
    }

    @Transactional
    public StudyResource recordDownload(Long id) {
        StudyResource r = studyResourceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resource not found"));
        r.setDownloadCount((r.getDownloadCount() == null ? 0 : r.getDownloadCount()) + 1);
        return studyResourceRepository.save(r);
    }

    // ---- Dynamic Site Content Blocks ----
    @Transactional(readOnly = true)
    public List<SiteContentBlock> listContentAdmin() {
        return contentBlockRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Map<String, SiteContentBlock> getPublicContentMap() {
        Map<String, SiteContentBlock> map = new LinkedHashMap<>();
        for (SiteContentBlock b : contentBlockRepository.findByActiveTrueOrderBySectionKeyAsc()) {
            map.put(b.getSectionKey(), b);
        }
        return map;
    }

    @Transactional
    public SiteContentBlock upsertContentBlock(String sectionKey, HumDashDtos.SiteContentBlockRequest req) {
        SiteContentBlock block = contentBlockRepository.findBySectionKey(sectionKey)
                .orElseGet(() -> SiteContentBlock.builder().sectionKey(sectionKey).build());
        block.setTitle(req.getTitle().trim());
        block.setPayloadJson(req.getPayloadJson());
        block.setActive(req.isActive());
        return contentBlockRepository.save(block);
    }

    // ---- Blogs & Notices CRUD ----
    @Transactional(readOnly = true)
    public List<Notice> listBlogsAdmin() {
        return noticeRepository.findAll();
    }

    @Transactional
    public Notice createBlog(HumDashDtos.BlogRequest req) {
        String slug = (req.getSlug() == null || req.getSlug().isBlank())
                ? req.getTitle().toLowerCase().replaceAll("[^a-z0-9]+", "-").replaceAll("(^-|-$)", "")
                : req.getSlug().trim();
        Notice n = Notice.builder()
                .title(req.getTitle().trim())
                .slug(slug)
                .track(req.getTrack() == null ? "GENERAL" : req.getTrack())
                .category(req.getCategory().trim())
                .excerpt(req.getExcerpt().trim())
                .contentHtml(sanitizer.sanitize(req.getContentHtml()))
                .thumbnailUrl(req.getThumbnailUrl())
                .attachmentUrl(req.getAttachmentUrl())
                .publishedAt(Instant.now())
                .authorName("Admin")
                .status(req.getStatus() == null ? "PUBLISHED" : req.getStatus())
                .build();
        return noticeRepository.save(n);
    }

    @Transactional
    public Notice updateBlog(Long id, HumDashDtos.BlogRequest req) {
        Notice n = noticeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notice/Blog not found"));
        n.setTitle(req.getTitle().trim());
        if (req.getSlug() != null && !req.getSlug().isBlank()) n.setSlug(req.getSlug().trim());
        if (req.getTrack() != null) n.setTrack(req.getTrack());
        n.setCategory(req.getCategory().trim());
        n.setExcerpt(req.getExcerpt().trim());
        n.setContentHtml(sanitizer.sanitize(req.getContentHtml()));
        n.setThumbnailUrl(req.getThumbnailUrl());
        n.setAttachmentUrl(req.getAttachmentUrl());
        if (req.getStatus() != null) n.setStatus(req.getStatus());
        return noticeRepository.save(n);
    }

    @Transactional
    public Notice toggleBlogPublish(Long id) {
        Notice n = noticeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notice/Blog not found"));
        n.setStatus("PUBLISHED".equalsIgnoreCase(n.getStatus()) ? "DRAFT" : "PUBLISHED");
        return noticeRepository.save(n);
    }

    @Transactional
    public void deleteBlog(Long id) {
        noticeRepository.deleteById(id);
    }

    // ---- Weekly Papers CRUD + Server-Gated Public List ----
    @Transactional(readOnly = true)
    public List<WeeklyPaper> listWeeklyPapersAdmin() {
        return weeklyPaperRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional(readOnly = true)
    public List<HumDashDtos.PublicWeeklyPaperDto> listWeeklyPapersPublic(String force) {
        Instant now = Instant.now();
        return weeklyPaperRepository.findByPublishedTrueOrderByCreatedAtDesc().stream()
                .filter(p -> force == null || force.isBlank() || "ALL".equalsIgnoreCase(force)
                        || force.equalsIgnoreCase(p.getTargetForce()) || "ALL".equalsIgnoreCase(p.getTargetForce()))
                .map(p -> {
                    boolean unlocked = p.getAnswerReleaseAt() == null || !now.isBefore(p.getAnswerReleaseAt());
                    return HumDashDtos.PublicWeeklyPaperDto.builder()
                            .id(p.getId())
                            .title(p.getTitle())
                            .weekLabel(p.getWeekLabel())
                            .targetForce(p.getTargetForce())
                            .durationMinutes(p.getDurationMinutes())
                            .paperPdfUrl(p.getPaperPdfUrl())
                            .answerPdfUrl(unlocked ? p.getAnswerPdfUrl() : null)
                            .answerReleaseAt(p.getAnswerReleaseAt())
                            .answersUnlocked(unlocked)
                            .createdAt(p.getCreatedAt())
                            .build();
                })
                .toList();
    }

    @Transactional
    public WeeklyPaper createWeeklyPaper(HumDashDtos.WeeklyPaperRequest req) {
        WeeklyPaper wp = WeeklyPaper.builder()
                .title(req.getTitle().trim())
                .weekLabel(req.getWeekLabel().trim())
                .targetForce(req.getTargetForce().trim())
                .durationMinutes(req.getDurationMinutes())
                .paperPdfUrl(req.getPaperPdfUrl().trim())
                .answerPdfUrl(req.getAnswerPdfUrl())
                .answerReleaseAt(req.getAnswerReleaseAt())
                .published(req.isPublished())
                .build();
        return weeklyPaperRepository.save(wp);
    }

    @Transactional
    public WeeklyPaper updateWeeklyPaper(Long id, HumDashDtos.WeeklyPaperRequest req) {
        WeeklyPaper wp = weeklyPaperRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Weekly paper not found"));
        wp.setTitle(req.getTitle().trim());
        wp.setWeekLabel(req.getWeekLabel().trim());
        wp.setTargetForce(req.getTargetForce().trim());
        wp.setDurationMinutes(req.getDurationMinutes());
        wp.setPaperPdfUrl(req.getPaperPdfUrl().trim());
        wp.setAnswerPdfUrl(req.getAnswerPdfUrl());
        wp.setAnswerReleaseAt(req.getAnswerReleaseAt());
        wp.setPublished(req.isPublished());
        return weeklyPaperRepository.save(wp);
    }

    @Transactional
    public void deleteWeeklyPaper(Long id) {
        weeklyPaperRepository.deleteById(id);
    }
}
