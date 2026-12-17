package com.gurkhayouth.api.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gurkhayouth.api.common.ResourceNotFoundException;
import com.gurkhayouth.api.dto.PracticeDtos;
import com.gurkhayouth.api.dto.PublicHomeDto;
import com.gurkhayouth.api.entity.PracticeQuestion;
import com.gurkhayouth.api.entity.PracticeSet;
import com.gurkhayouth.api.repository.PracticeQuestionRepository;
import com.gurkhayouth.api.repository.PracticeSetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class PracticeService {

    private final PracticeSetRepository practiceSetRepository;
    private final PracticeQuestionRepository questionRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    // ==================== PUBLIC (WITH SERVER-SIDE ANSWER GATING) ====================

    public List<PracticeDtos.PublicPracticeSetSummaryDto> listPublishedSets(String track, String category) {
        Instant now = Instant.now();
        return practiceSetRepository
                .findByStatusAndPublishAtLessThanEqualOrderByWeekNumberDescPublishAtDesc("PUBLISHED", now)
                .stream()
                .filter(s -> track == null || track.isBlank() || "ALL".equalsIgnoreCase(track) || s.getTrack().equalsIgnoreCase(track))
                .filter(s -> category == null || category.isBlank() || "ALL".equalsIgnoreCase(category) || s.getCategory().equalsIgnoreCase(category))
                .map(s -> toPublicSummary(s, now))
                .toList();
    }

    public PracticeDtos.PublicPracticeSetSummaryDto getLatestPublishedSet() {
        List<PracticeDtos.PublicPracticeSetSummaryDto> sets = listPublishedSets(null, null);
        return sets.isEmpty() ? null : sets.get(0);
    }

    public List<PublicHomeDto.PracticeTrackCardDto> buildHomepagePracticeTracks() {
        Instant now = Instant.now();
        List<PracticeSet> published = practiceSetRepository
                .findByStatusAndPublishAtLessThanEqualOrderByWeekNumberDescPublishAtDesc("PUBLISHED", now);

        return List.of(
                buildTrackCard("BRITISH_ARMY", "TRACK 01 · SAMPLE PAPER", "British Army",
                        "English comprehension, arithmetic, and numerical reasoning.", published),
                buildTrackCard("SINGAPORE_POLICE", "TRACK 02 · SAMPLE PAPER", "Singapore Police",
                        "English comprehension, logical reasoning, and basic numeracy.", published)
        );
    }

    private PublicHomeDto.PracticeTrackCardDto buildTrackCard(
            String trackCode, String badge, String title, String description, List<PracticeSet> published
    ) {
        PracticeSet set = published.stream()
                .filter(s -> trackCode.equalsIgnoreCase(s.getTrack()))
                .findFirst()
                .orElseGet(() -> published.stream().findFirst().orElse(null));

        PublicHomeDto.SampleQuestionDto sample = null;
        if (set != null) {
            List<PracticeQuestion> qs = questionRepository.findByPracticeSetIdOrderByQuestionOrderAscIdAsc(set.getId());
            PracticeQuestion mcq = qs.stream()
                    .filter(q -> "MCQ".equalsIgnoreCase(q.getQuestionType()))
                    .findFirst()
                    .orElse(null);
            if (mcq != null) {
                sample = PublicHomeDto.SampleQuestionDto.builder()
                        .questionText("1. " + mcq.getQuestionText())
                        .options(extractOptionTexts(mcq.getOptionsJson()))
                        .build();
            }
        }

        return PublicHomeDto.PracticeTrackCardDto.builder()
                .trackCode(trackCode)
                .trackBadge(badge)
                .title(title)
                .description(description)
                .latestSetSlug(set != null ? set.getSlug() : null)
                .sampleQuestion(sample)
                .build();
    }

    private List<String> extractOptionTexts(String optionsJson) {
        if (optionsJson == null || optionsJson.isBlank()) return List.of();
        try {
            List<Map<String, String>> list = objectMapper.readValue(optionsJson, new TypeReference<>() {});
            return list.stream().map(m -> m.getOrDefault("text", "")).filter(t -> !t.isBlank()).toList();
        } catch (Exception e) {
            return List.of();
        }
    }

    public PracticeDtos.PublicPracticeSetDetailDto getPublishedSetBySlug(String slug) {
        PracticeSet set = practiceSetRepository.findBySlugAndStatus(slug, "PUBLISHED")
                .orElseThrow(() -> new ResourceNotFoundException("Practice set not found"));

        Instant now = Instant.now();
        boolean unlocked = isAnswersUnlocked(set, now);

        List<PracticeDtos.PublicPracticeQuestionDto> questions = questionRepository
                .findByPracticeSetIdOrderByQuestionOrderAscIdAsc(set.getId())
                .stream()
                .map(q -> PracticeDtos.PublicPracticeQuestionDto.builder()
                        .id(q.getId())
                        .questionOrder(q.getQuestionOrder())
                        .questionType(q.getQuestionType())
                        .questionText(q.getQuestionText())
                        .imageUrl(q.getImageUrl())
                        .optionsJson(q.getOptionsJson())
                        // Strict server-side gating: strip answers before answerReleaseAt
                        .correctOption(unlocked ? q.getCorrectOption() : null)
                        .modelAnswer(unlocked ? q.getModelAnswer() : null)
                        .explanation(unlocked ? q.getExplanation() : null)
                        .build())
                .toList();

        return PracticeDtos.PublicPracticeSetDetailDto.builder()
                .practiceSet(toPublicSummary(set, now))
                .questions(questions)
                .build();
    }

    private boolean isAnswersUnlocked(PracticeSet set, Instant now) {
        return set.getAnswerReleaseAt() == null || !now.isBefore(set.getAnswerReleaseAt());
    }

    private PracticeDtos.PublicPracticeSetSummaryDto toPublicSummary(PracticeSet set, Instant now) {
        boolean unlocked = isAnswersUnlocked(set, now);
        return PracticeDtos.PublicPracticeSetSummaryDto.builder()
                .id(set.getId())
                .title(set.getTitle())
                .slug(set.getSlug())
                .weekNumber(set.getWeekNumber())
                .track(set.getTrack())
                .category(set.getCategory())
                .description(set.getDescription())
                .durationMinutes(set.getDurationMinutes())
                .questionPdfUrl(set.getQuestionPdfUrl())
                // Only expose answer PDF URL after answerReleaseAt
                .answerPdfUrl(unlocked ? set.getAnswerPdfUrl() : null)
                .publishAt(set.getPublishAt())
                .answerReleaseAt(set.getAnswerReleaseAt())
                .answersUnlocked(unlocked)
                .questionCount(questionRepository.countByPracticeSetId(set.getId()))
                .build();
    }

    // ==================== ADMIN CRUD ====================

    public List<PracticeSet> listAllSetsAdmin() {
        return practiceSetRepository.findAllByOrderByWeekNumberDescCreatedAtDesc();
    }

    public PracticeSet getSetAdmin(Long id) {
        return practiceSetRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Practice set not found"));
    }

    @Transactional
    public PracticeSet createSet(PracticeDtos.AdminPracticeSetRequest req) {
        String slug = resolveSlug(req.getSlug(), req.getTitle());
        if (practiceSetRepository.existsBySlug(slug)) {
            slug = slug + "-" + System.currentTimeMillis() % 10000;
        }
        PracticeSet set = PracticeSet.builder()
                .title(req.getTitle().trim())
                .slug(slug)
                .weekNumber(req.getWeekNumber())
                .track(req.getTrack())
                .category(req.getCategory())
                .description(req.getDescription())
                .durationMinutes(req.getDurationMinutes())
                .questionPdfUrl(req.getQuestionPdfUrl())
                .answerPdfUrl(req.getAnswerPdfUrl())
                .publishAt(req.getPublishAt() != null ? req.getPublishAt() : Instant.now())
                .answerReleaseAt(req.getAnswerReleaseAt() != null ? req.getAnswerReleaseAt() : Instant.now())
                .status(req.getStatus() != null ? req.getStatus() : "PUBLISHED")
                .build();
        return practiceSetRepository.save(set);
    }

    @Transactional
    public PracticeSet updateSet(Long id, PracticeDtos.AdminPracticeSetRequest req) {
        PracticeSet set = getSetAdmin(id);
        set.setTitle(req.getTitle().trim());
        if (req.getSlug() != null && !req.getSlug().isBlank()) {
            set.setSlug(req.getSlug().trim().toLowerCase());
        }
        set.setWeekNumber(req.getWeekNumber());
        set.setTrack(req.getTrack());
        set.setCategory(req.getCategory());
        set.setDescription(req.getDescription());
        set.setDurationMinutes(req.getDurationMinutes());
        set.setQuestionPdfUrl(req.getQuestionPdfUrl());
        set.setAnswerPdfUrl(req.getAnswerPdfUrl());
        if (req.getPublishAt() != null) set.setPublishAt(req.getPublishAt());
        if (req.getAnswerReleaseAt() != null) set.setAnswerReleaseAt(req.getAnswerReleaseAt());
        if (req.getStatus() != null) set.setStatus(req.getStatus());
        return practiceSetRepository.save(set);
    }

    @Transactional
    public void deleteSet(Long id) {
        PracticeSet set = getSetAdmin(id);
        practiceSetRepository.delete(set);
    }

    public List<PracticeQuestion> listQuestionsAdmin(Long setId) {
        getSetAdmin(setId);
        return questionRepository.findByPracticeSetIdOrderByQuestionOrderAscIdAsc(setId);
    }

    @Transactional
    public PracticeQuestion addQuestion(Long setId, PracticeDtos.AdminPracticeQuestionRequest req) {
        PracticeSet set = getSetAdmin(setId);
        PracticeQuestion q = PracticeQuestion.builder()
                .practiceSet(set)
                .questionOrder(req.getQuestionOrder())
                .questionType(req.getQuestionType())
                .questionText(req.getQuestionText())
                .imageUrl(req.getImageUrl())
                .optionsJson(req.getOptionsJson())
                .correctOption(req.getCorrectOption())
                .modelAnswer(req.getModelAnswer())
                .explanation(req.getExplanation())
                .build();
        return questionRepository.save(q);
    }

    @Transactional
    public PracticeQuestion updateQuestion(Long questionId, PracticeDtos.AdminPracticeQuestionRequest req) {
        PracticeQuestion q = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found"));
        q.setQuestionOrder(req.getQuestionOrder());
        q.setQuestionType(req.getQuestionType());
        q.setQuestionText(req.getQuestionText());
        q.setImageUrl(req.getImageUrl());
        q.setOptionsJson(req.getOptionsJson());
        q.setCorrectOption(req.getCorrectOption());
        q.setModelAnswer(req.getModelAnswer());
        q.setExplanation(req.getExplanation());
        return questionRepository.save(q);
    }

    @Transactional
    public void deleteQuestion(Long questionId) {
        PracticeQuestion q = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found"));
        questionRepository.delete(q);
    }

    private String resolveSlug(String slug, String title) {
        String source = (slug != null && !slug.isBlank()) ? slug : title;
        return source.toLowerCase()
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("(^-|-$)", "");
    }
}
