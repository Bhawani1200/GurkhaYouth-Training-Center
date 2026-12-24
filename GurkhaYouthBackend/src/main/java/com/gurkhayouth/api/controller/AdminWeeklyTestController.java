package com.gurkhayouth.api.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.common.BadRequestException;
import com.gurkhayouth.api.dto.PracticeDtos;
import com.gurkhayouth.api.entity.PracticeQuestion;
import com.gurkhayouth.api.entity.PracticeSet;
import com.gurkhayouth.api.service.PracticeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStreamReader;
import java.io.Reader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/weekly-tests")
@RequiredArgsConstructor
public class AdminWeeklyTestController {

    private final PracticeService practiceService;
    private final ObjectMapper objectMapper;

    @GetMapping
    public ApiResponse<List<PracticeSet>> listSets() {
        return ApiResponse.ok(practiceService.listAllSetsAdmin());
    }

    @PostMapping
    public ApiResponse<PracticeSet> createSet(@Valid @RequestBody PracticeDtos.AdminPracticeSetRequest req) {
        return ApiResponse.ok("Weekly test created", practiceService.createSet(req));
    }

    @PutMapping("/{id}")
    public ApiResponse<PracticeSet> updateSet(
            @PathVariable Long id,
            @Valid @RequestBody PracticeDtos.AdminPracticeSetRequest req
    ) {
        return ApiResponse.ok("Weekly test updated", practiceService.updateSet(id, req));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteSet(@PathVariable Long id) {
        practiceService.deleteSet(id);
        return ApiResponse.ok("Weekly test deleted", null);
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

    @PostMapping("/{setId}/import-csv")
    public ApiResponse<List<PracticeQuestion>> importCsv(
            @PathVariable Long setId,
            @RequestParam("file") MultipartFile file
    ) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("CSV file is required");
        }
        List<PracticeQuestion> created = new ArrayList<>();
        int nextOrder = practiceService.listQuestionsAdmin(setId).size() + 1;

        try (Reader reader = new InputStreamReader(file.getInputStream(), StandardCharsets.UTF_8);
             CSVParser parser = CSVFormat.DEFAULT.builder().setHeader().setSkipHeaderRecord(true).build().parse(reader)) {
            for (CSVRecord rec : parser) {
                String questionText = rec.get("question");
                String optA = rec.isMapped("optionA") ? rec.get("optionA") : "";
                String optB = rec.isMapped("optionB") ? rec.get("optionB") : "";
                String optC = rec.isMapped("optionC") ? rec.get("optionC") : "";
                String optD = rec.isMapped("optionD") ? rec.get("optionD") : "";
                String correct = rec.isMapped("correctOption") ? rec.get("correctOption") : "A";
                String explanation = rec.isMapped("explanation") ? rec.get("explanation") : "";

                PracticeDtos.AdminPracticeQuestionRequest qReq = new PracticeDtos.AdminPracticeQuestionRequest();
                qReq.setQuestionOrder(nextOrder++);
                qReq.setQuestionType("MCQ");
                qReq.setQuestionText(questionText);
                qReq.setOptionsJson(objectMapper.writeValueAsString(List.of(optA, optB, optC, optD)));
                qReq.setCorrectOption(correct);
                qReq.setExplanation(explanation);
                created.add(practiceService.addQuestion(setId, qReq));
            }
        } catch (Exception ex) {
            throw new BadRequestException("Failed to parse CSV: " + ex.getMessage());
        }
        return ApiResponse.ok("Imported " + created.size() + " questions", created);
    }
}
