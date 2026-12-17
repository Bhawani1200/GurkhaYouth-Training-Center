package com.gurkhayouth.api.service;

import com.gurkhayouth.api.common.ResourceNotFoundException;
import com.gurkhayouth.api.dto.InquiryDtos;
import com.gurkhayouth.api.entity.Inquiry;
import com.gurkhayouth.api.repository.InquiryRepository;
import lombok.RequiredArgsConstructor;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVPrinter;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.io.StringWriter;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InquiryService {

    private final InquiryRepository inquiryRepository;

    @Transactional
    public Inquiry submitPublicInquiry(InquiryDtos.PublicInquiryRequest req) {
        Inquiry inquiry = Inquiry.builder()
                .fullName(req.getFullName().trim())
                .age(req.getAge())
                .phone(req.getPhone().trim())
                .email(req.getEmail() != null ? req.getEmail().trim() : null)
                .district(req.getDistrict() != null ? req.getDistrict().trim() : null)
                .preferredTrack(req.getPreferredTrack() != null ? req.getPreferredTrack() : "British Army")
                .selectedProgram(req.getSelectedProgram() != null && !req.getSelectedProgram().isBlank()
                        ? req.getSelectedProgram() : req.getPreferredTrack())
                .inquiryType(req.getInquiryType() != null && !req.getInquiryType().isBlank()
                        ? req.getInquiryType() : "CONSULTATION")
                .message(req.getMessage())
                .status("NEW")
                .build();
        return inquiryRepository.save(inquiry);
    }

    public Page<Inquiry> searchAdmin(String status, String q, int page, int size) {
        return inquiryRepository.search(status, q, PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 100)));
    }

    @Transactional
    public Inquiry updateAdmin(Long id, InquiryDtos.AdminInquiryUpdateRequest req) {
        Inquiry inquiry = inquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Inquiry not found"));
        inquiry.setStatus(req.getStatus());
        inquiry.setAdminNotes(req.getAdminNotes());
        return inquiryRepository.save(inquiry);
    }

    @Transactional
    public void deleteAdmin(Long id) {
        Inquiry inquiry = inquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Inquiry not found"));
        inquiryRepository.delete(inquiry);
    }

    public String exportCsv(String status, String q) {
        List<Inquiry> rows = inquiryRepository.search(status, q, PageRequest.of(0, 5000)).getContent();
        StringWriter writer = new StringWriter();
        CSVFormat format = CSVFormat.DEFAULT.builder()
                .setHeader("ID", "Full Name", "Age", "Phone", "Email", "District",
                        "Preferred Track", "Inquiry Type", "Status", "Message", "Admin Notes", "Created At")
                .build();

        try (CSVPrinter printer = new CSVPrinter(writer, format)) {
            for (Inquiry i : rows) {
                printer.printRecord(
                        i.getId(),
                        i.getFullName(),
                        i.getAge(),
                        i.getPhone(),
                        i.getEmail(),
                        i.getDistrict(),
                        i.getPreferredTrack(),
                        i.getInquiryType(),
                        i.getStatus(),
                        i.getMessage(),
                        i.getAdminNotes(),
                        i.getCreatedAt()
                );
            }
        } catch (IOException e) {
            throw new IllegalStateException("Failed to generate CSV", e);
        }
        return writer.toString();
    }
}
