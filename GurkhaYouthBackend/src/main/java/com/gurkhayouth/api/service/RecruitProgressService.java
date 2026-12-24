package com.gurkhayouth.api.service;

import com.gurkhayouth.api.common.BadRequestException;
import com.gurkhayouth.api.common.ResourceNotFoundException;
import com.gurkhayouth.api.dto.HumDashDtos;
import com.gurkhayouth.api.entity.Member;
import com.gurkhayouth.api.entity.RecruitProgressLog;
import com.gurkhayouth.api.repository.MemberRepository;
import com.gurkhayouth.api.repository.RecruitProgressLogRepository;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.YearMonth;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class RecruitProgressService {

    private final MemberRepository memberRepository;
    private final RecruitProgressLogRepository progressRepository;
    private final ObjectProvider<JavaMailSender> mailSenderProvider;

    @Value("${spring.mail.username:}")
    private String mailUsername;

    public int parseRunningSeconds(String raw) {
        if (raw == null || raw.isBlank()) {
            throw new BadRequestException("Running time is required (e.g., 2:10)");
        }
        String trimmed = raw.trim();
        if (trimmed.contains(":") || trimmed.contains(".")) {
            String[] parts = trimmed.split("[:.]");
            if (parts.length != 2) {
                throw new BadRequestException("Invalid running time format. Use mm:ss (e.g., 2:10)");
            }
            try {
                int mins = Integer.parseInt(parts[0]);
                int secs = Integer.parseInt(parts[1]);
                if (mins < 0 || secs < 0 || secs >= 60) {
                    throw new BadRequestException("Seconds must be between 00 and 59");
                }
                return mins * 60 + secs;
            } catch (NumberFormatException ex) {
                throw new BadRequestException("Invalid running time numbers");
            }
        }
        try {
            int seconds = Integer.parseInt(trimmed);
            if (seconds < 0) throw new BadRequestException("Running seconds cannot be negative");
            return seconds;
        } catch (NumberFormatException ex) {
            throw new BadRequestException("Invalid running time format");
        }
    }

    public String formatSeconds(int totalSeconds) {
        if (totalSeconds <= 0) return "0:00";
        int mins = totalSeconds / 60;
        int secs = totalSeconds % 60;
        return String.format("%d:%02d", mins, secs);
    }

    public String computeRating(int readinessPct) {
        if (readinessPct >= 85) return "EXCELLENT";
        if (readinessPct >= 70) return "GOOD";
        if (readinessPct >= 50) return "IN_PROGRESS";
        return "NEEDS_FOCUS";
    }

    @Transactional
    public HumDashDtos.ProgressLogItemDto logProgress(HumDashDtos.ProgressLogRequest req) {
        Member member = memberRepository.findById(req.getMemberId())
                .orElseThrow(() -> new ResourceNotFoundException("Member not found"));

        int runningSeconds = parseRunningSeconds(req.getRunningTime());
        RecruitProgressLog entity = RecruitProgressLog.builder()
                .member(member)
                .logMonth(req.getLogMonth())
                .weekNumber(req.getWeekNumber())
                .heavesCount(req.getHeavesCount())
                .runningSeconds(runningSeconds)
                .otherActivityName(req.getOtherActivityName() == null ? "Other Drill" : req.getOtherActivityName().trim())
                .otherActivityScore(req.getOtherActivityScore())
                .remarks(req.getRemarks())
                .loggedAt(Instant.now())
                .build();

        RecruitProgressLog saved = progressRepository.save(entity);
        return toItemDto(saved);
    }

    @Transactional
    public void deleteLog(Long id) {
        if (!progressRepository.existsById(id)) {
            throw new ResourceNotFoundException("Progress log not found");
        }
        progressRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public List<HumDashDtos.MonthlyMemberProgressDto> getMonthlySummary(String month) {
        String targetMonth = (month == null || month.isBlank()) ? YearMonth.now().toString() : month.trim();
        List<Member> members = memberRepository.findByStatusOrderByFullNameAsc("ACTIVE");
        List<RecruitProgressLog> allLogs = progressRepository.findByLogMonthOrderByMemberIdAscWeekNumberAsc(targetMonth);
        Map<Long, List<RecruitProgressLog>> byMember = allLogs.stream()
                .collect(Collectors.groupingBy(l -> l.getMember().getId()));

        List<HumDashDtos.MonthlyMemberProgressDto> result = new ArrayList<>();
        for (Member m : members) {
            List<RecruitProgressLog> logs = byMember.getOrDefault(m.getId(), List.of());
            if (logs.isEmpty()) {
                result.add(HumDashDtos.MonthlyMemberProgressDto.builder()
                        .memberId(m.getId())
                        .fullName(m.getFullName())
                        .phone(m.getPhone())
                        .email(m.getEmail())
                        .targetForce(m.getTargetForce())
                        .batchName(m.getBatchName())
                        .logMonth(targetMonth)
                        .weeksLogged(0)
                        .avgHeaves(0)
                        .avgRunningSeconds(0)
                        .avgRunningFormatted("0:00")
                        .avgOtherScore(0)
                        .overallReadinessPct(0)
                        .rating("NEEDS_FOCUS")
                        .logs(List.of())
                        .build());
                continue;
            }

            double avgHeaves = logs.stream().mapToInt(RecruitProgressLog::getHeavesCount).average().orElse(0);
            int avgRunSec = (int) Math.round(logs.stream().mapToInt(RecruitProgressLog::getRunningSeconds).average().orElse(0));
            int avgOther = (int) Math.round(logs.stream().mapToInt(RecruitProgressLog::getOtherActivityScore).average().orElse(0));

            // Normalize against selection benchmarks: 18+ heaves = 100%, <= 130s (2:10) run = 100%
            double heavesPct = Math.min(100.0, (avgHeaves / 18.0) * 100.0);
            double runPct = avgRunSec <= 0 ? 0.0 : Math.min(100.0, (130.0 / avgRunSec) * 100.0);
            int readiness = (int) Math.round((heavesPct + runPct + avgOther) / 3.0);

            result.add(HumDashDtos.MonthlyMemberProgressDto.builder()
                    .memberId(m.getId())
                    .fullName(m.getFullName())
                    .phone(m.getPhone())
                    .email(m.getEmail())
                    .targetForce(m.getTargetForce())
                    .batchName(m.getBatchName())
                    .logMonth(targetMonth)
                    .weeksLogged(logs.size())
                    .avgHeaves(Math.round(avgHeaves * 10.0) / 10.0)
                    .avgRunningSeconds(avgRunSec)
                    .avgRunningFormatted(formatSeconds(avgRunSec))
                    .avgOtherScore(avgOther)
                    .overallReadinessPct(readiness)
                    .rating(computeRating(readiness))
                    .logs(logs.stream().map(this::toItemDto).toList())
                    .build());
        }
        return result;
    }

    public HumDashDtos.SendReportResultDto sendMonthlyReportsToAll(String month) {
        String targetMonth = (month == null || month.isBlank()) ? YearMonth.now().toString() : month.trim();
        List<HumDashDtos.MonthlyMemberProgressDto> summaries = getMonthlySummary(targetMonth);
        JavaMailSender mailSender = mailSenderProvider.getIfAvailable();

        boolean smtpReady = mailSender != null && mailUsername != null && !mailUsername.isBlank();
        int emailed = 0;
        int skipped = 0;

        for (HumDashDtos.MonthlyMemberProgressDto s : summaries) {
            if (!smtpReady || s.getEmail() == null || s.getEmail().isBlank()) {
                skipped++;
                continue;
            }
            try {
                MimeMessage msg = mailSender.createMimeMessage();
                MimeMessageHelper helper = new MimeMessageHelper(msg, true, "UTF-8");
                helper.setFrom(mailUsername);
                helper.setTo(s.getEmail());
                helper.setSubject("GurkhaYouth Monthly Progress Report (" + targetMonth + ") — " + s.getRating());
                helper.setText(buildEmailHtml(s), true);
                mailSender.send(msg);
                emailed++;
            } catch (Exception ex) {
                log.warn("Failed to send progress report to {}: {}", s.getEmail(), ex.getMessage());
                skipped++;
            }
        }

        String note = smtpReady
                ? "Dispatched personalized monthly progress emails."
                : "SMTP credentials not configured in environment; generated summaries for WhatsApp/manual sharing.";

        return HumDashDtos.SendReportResultDto.builder()
                .month(targetMonth)
                .totalMembers(summaries.size())
                .emailedCount(emailed)
                .skippedCount(skipped)
                .note(note)
                .build();
    }

    private String buildEmailHtml(HumDashDtos.MonthlyMemberProgressDto s) {
        return """
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e2e8f0;padding:24px;">
              <h2 style="color:#165B38;margin-top:0;">GurkhaYouth Monthly Progress Report (%s)</h2>
              <p>Hello <strong>%s</strong> (%s · %s),</p>
              <table style="width:100%%;border-collapse:collapse;margin:16px 0;">
                <tr><td style="padding:8px;border:1px solid #e2e8f0;">Weeks Logged</td><td style="padding:8px;border:1px solid #e2e8f0;"><strong>%d</strong></td></tr>
                <tr><td style="padding:8px;border:1px solid #e2e8f0;">Avg Heaves</td><td style="padding:8px;border:1px solid #e2e8f0;"><strong>%.1f</strong></td></tr>
                <tr><td style="padding:8px;border:1px solid #e2e8f0;">Avg Running Time</td><td style="padding:8px;border:1px solid #e2e8f0;"><strong>%s</strong></td></tr>
                <tr><td style="padding:8px;border:1px solid #e2e8f0;">Avg Other Activity</td><td style="padding:8px;border:1px solid #e2e8f0;"><strong>%d%%</strong></td></tr>
                <tr><td style="padding:8px;border:1px solid #e2e8f0;">Overall Readiness</td><td style="padding:8px;border:1px solid #e2e8f0;"><strong>%d%% (%s)</strong></td></tr>
              </table>
              <p style="color:#64748b;font-size:12px;">Keep training with discipline — GurkhaYouth Training Center</p>
            </div>
        """.formatted(
                s.getLogMonth(), s.getFullName(), s.getTargetForce(), s.getBatchName(),
                s.getWeeksLogged(), s.getAvgHeaves(), s.getAvgRunningFormatted(),
                s.getAvgOtherScore(), s.getOverallReadinessPct(), s.getRating()
        );
    }

    private HumDashDtos.ProgressLogItemDto toItemDto(RecruitProgressLog log) {
        return HumDashDtos.ProgressLogItemDto.builder()
                .id(log.getId())
                .weekNumber(log.getWeekNumber())
                .heavesCount(log.getHeavesCount())
                .runningSeconds(log.getRunningSeconds())
                .runningTimeFormatted(formatSeconds(log.getRunningSeconds()))
                .otherActivityName(log.getOtherActivityName())
                .otherActivityScore(log.getOtherActivityScore())
                .remarks(log.getRemarks())
                .loggedAt(log.getLoggedAt())
                .build();
    }
}
