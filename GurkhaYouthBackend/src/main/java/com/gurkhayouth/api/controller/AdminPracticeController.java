package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.dto.PracticeDtos;
import com.gurkhayouth.api.entity.PracticeQuestion;
import com.gurkhayouth.api.entity.PracticeSet;
import com.gurkhayouth.api.service.PracticeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/practice-sets")
@RequiredArgsConstructor
public class AdminPracticeController {

    private final PracticeService practiceService;

    @GetMapping
    public ApiResponse<List<PracticeSet>> listSets() {
        return ApiResponse.ok(practiceService.listAllSetsAdmin());
    }

    @GetMapping("/{id}")
    public ApiResponse<PracticeSet> getSet(@PathVariable Long id) {
        return ApiResponse.ok(practiceService.getSetAdmin(id));
    }

    @PostMapping
    public ApiResponse<PracticeSet> createSet(@Valid @RequestBody PracticeDtos.AdminPracticeSetRequest req) {
        return ApiResponse.ok("Practice set created", practiceService.createSet(req));
    }

    @PutMapping("/{id}")
    public ApiResponse<PracticeSet> updateSet(
            @PathVariable Long id,
            @Valid @RequestBody PracticeDtos.AdminPracticeSetRequest req
    ) {
        return ApiResponse.ok("Practice set updated", practiceService.updateSet(id, req));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteSet(@PathVariable Long id) {
        practiceService.deleteSet(id);
        return ApiResponse.ok("Practice set deleted", null);
    }

    @GetMapping("/{setId}/questions")
    public ApiResponse<List<PracticeQuestion>> listQuestions(@PathVariable Long setId) {
        return ApiResponse.ok(practiceService.listQuestionsAdmin(setId));
    }

    @PostMapping("/{setId}/questions")
    public ApiResponse<PracticeQuestion> addQuestion(
            @PathVariable Long setId,
            @Valid @RequestBody PracticeDtos.AdminPracticeQuestionRequest req
    ) {
        return ApiResponse.ok("Question added", practiceService.addQuestion(setId, req));
    }

    @PutMapping("/questions/{questionId}")
    public ApiResponse<PracticeQuestion> updateQuestion(
            @PathVariable Long questionId,
            @Valid @RequestBody PracticeDtos.AdminPracticeQuestionRequest req
    ) {
        return ApiResponse.ok("Question updated", practiceService.updateQuestion(questionId, req));
    }

    @DeleteMapping("/questions/{questionId}")
    public ApiResponse<Void> deleteQuestion(@PathVariable Long questionId) {
        practiceService.deleteQuestion(questionId);
        return ApiResponse.ok("Question deleted", null);
    }
}
