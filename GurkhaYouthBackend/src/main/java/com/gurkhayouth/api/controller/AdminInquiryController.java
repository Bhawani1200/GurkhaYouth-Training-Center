package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.common.ResourceNotFoundException;
import com.gurkhayouth.api.dto.InquiryDtos;
import com.gurkhayouth.api.entity.Inquiry;
import com.gurkhayouth.api.repository.InquiryRepository;
import com.gurkhayouth.api.service.InquiryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin/inquiries")
@RequiredArgsConstructor
public class AdminInquiryController {

    private final InquiryService inquiryService;
    private final InquiryRepository inquiryRepository;

    @GetMapping
    public ApiResponse<List<Inquiry>> listInquiries(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        Page<Inquiry> result = inquiryService.searchAdmin(status, q, page, size);
        return ApiResponse.paged(result, result.getContent());
    }

    @PatchMapping("/{id}")
    public ApiResponse<Inquiry> updateInquiry(
            @PathVariable Long id,
            @Valid @RequestBody InquiryDtos.AdminInquiryUpdateRequest req
    ) {
        return ApiResponse.ok("Inquiry updated", inquiryService.updateAdmin(id, req));
    }

    @PatchMapping("/{id}/status")
    public ApiResponse<Inquiry> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body
    ) {
        Inquiry inq = inquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Inquiry not found"));
        if (body.containsKey("status") && body.get("status") != null) {
            inq.setStatus(body.get("status"));
        }
        if (body.containsKey("adminNote")) {
            inq.setAdminNotes(body.get("adminNote"));
        }
        if (body.containsKey("adminNotes")) {
            inq.setAdminNotes(body.get("adminNotes"));
        }
        return ApiResponse.ok("Inquiry status updated", inquiryRepository.save(inq));
    }

    @PatchMapping("/{id}/read")
    public ApiResponse<Inquiry> markRead(@PathVariable Long id) {
        Inquiry inq = inquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Inquiry not found"));
        inq.setRead(true);
        return ApiResponse.ok("Inquiry marked as read", inquiryRepository.save(inq));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteInquiry(@PathVariable Long id) {
        inquiryService.deleteAdmin(id);
        return ApiResponse.ok("Inquiry deleted", null);
    }

    @GetMapping("/export")
    public ResponseEntity<byte[]> exportCsv(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String q
    ) {
        String csv = inquiryService.exportCsv(status, q);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=gurkhayouth-inquiries.csv")
                .contentType(new MediaType("text", "csv", StandardCharsets.UTF_8))
                .body(csv.getBytes(StandardCharsets.UTF_8));
    }
}
