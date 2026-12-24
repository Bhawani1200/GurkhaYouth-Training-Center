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
            throw new BadRequestException("800m running time is required (e.g., 2:10)");
        }
        String trimmed = raw.trim();
        if (trimmed.contains(":") || trimmed.contains(".")) {
            String[] parts = trimmed.split("[:.]");
            if (parts.length != 2) {
                throw new BadRequestException("Invalid running time format. Use m:ss (e.g., 2:10)");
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

        int runSeconds = parseRunningSeconds(req.getRun800mTime());
        RecruitProgressLog entity = progressRepository
                .findByMemberIdAndLogMonthAndWeekNumber(member.getId(), req.getLogMonth(), req.getWeekNumber())
                .orElseGet(() -> RecruitProgressLog.builder()
                        .member(member)
                        .logMonth(req.getLogMonth())
                        .weekNumber(req.getWeekNumber())
                        .build());

        entity.setHeavesCount(req.getHeavesCount());
        entity.setRunningSeconds(runSeconds);
        entity.setRun800mSeconds(runSeconds);
        entity.setEnglishScore(req.getEnglishScore());
        entity.setMathScore(req.getMathScore());
        entity.setOtherActivityName("English & Math");
        entity.setOtherActivityScore((int) Math.round((req.getEnglishScore() + req.getMathScore()) / 2.0));
        entity.setRemarks(req.getRemarks());
        entity.setLoggedAt(Instant.now());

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
        return getMonthlySummary(month, null, null);
    }

    @Transactional(readOnly = true)
    public List<HumDashDtos.MonthlyMemberProgressDto> getMonthlySummary(String month, String batch, String force) {
        String targetMonth = (month == null || month.isBlank()) ? YearMonth.now().toString() : month.trim();
        List<Member> members = memberRepository.search(force, null, batch, null);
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
                        .totalHeaves(0)
                        .avgHeaves(0)
                        .avgRun800mSeconds(0)
                        .avgRun800mFormatted("0:00")
                        .totalEnglish(0)
                        .avgEnglish(0)
                        .totalMath(0)
                        .avgMath(0)
                        .overallReadinessPct(0)
                        .rating("NEEDS_FOCUS")
                        .logs(List.of())
                        .build());
                continue;
            }

            int totalHeaves = logs.stream().mapToInt(RecruitProgressLog::getHeavesCount).sum();
            double avgHeaves = totalHeaves / (double) logs.size();
            int avgRunSec = (int) Math.round(logs.stream().mapToInt(RecruitProgressLog::getRun800mSeconds).average().orElse(0));
            double totalEnglish = logs.stream().mapToDouble(RecruitProgressLog::getEnglishScore).sum();
            double avgEnglish = totalEnglish / logs.size();
            double totalMath = logs.stream().mapToDouble(RecruitProgressLog::getMathScore).sum();
            double avgMath = totalMath / logs.size();

            // Normalize: 18+ heaves = 100%, <= 130s (2:10) 800m run = 100%, English/Math = 0..100%
            double heavesPct = Math.min(100.0, (avgHeaves / 18.0) * 100.0);
            double runPct = avgRunSec <= 0 ? 0.0 : Math.min(100.0, (130.0 / avgRunSec) * 100.0);
            int readiness = (int) Math.round((heavesPct + runPct + avgEnglish + avgMath) / 4.0);

            result.add(HumDashDtos.MonthlyMemberProgressDto.builder()
                    .memberId(m.getId())
                    .fullName(m.getFullName())
                    .phone(m.getPhone())
                    .email(m.getEmail())
                    .targetForce(m.getTargetForce())
                    .batchName(m.getBatchName())
                    .logMonth(targetMonth)
                    .weeksLogged(logs.size())
                    .totalHeaves(totalHeaves)
                    .avgHeaves(Math.round(avgHeaves * 10.0) / 10.0)
                    .avgRun800mSeconds(avgRunSec)
                    .avgRun800mFormatted(formatSeconds(avgRunSec))
                    .totalEnglish(Math.round(totalEnglish * 10.0) / 10.0)
                    .avgEnglish(Math.round(avgEnglish * 10.0) / 10.0)
                    .totalMath(Math.round(totalMath * 10.0) / 10.0)
                    .avgMath(Math.round(avgMath * 10.0) / 10.0)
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
                : "SMTP credentials not configured in environment; use WhatsApp buttons to share directly.";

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
              <h2 style="color:#165B38;margin-top:0;">GurkhaYouth 1-Month Progress Report (%s)</h2>
              <p>Hello <strong>%s</strong> (%s · %s),</p>
              <table style="width:100%%;border-collapse:collapse;margin:16px 0;">
                <tr><td style="padding:8px;border:1px solid #e2e8f0;">Weeks Tracked</td><td style="padding:8px;border:1px solid #e2e8f0;"><strong>%d / 4</strong></td></tr>
                <tr><td style="padding:8px;border:1px solid #e2e8f0;">Avg Heaving</td><td style="padding:8px;border:1px solid #e2e8f0;"><strong>%.1f reps</strong></td></tr>
                <tr><td style="padding:8px;border:1px solid #e2e8f0;">Avg 800m Run</td><td style="padding:8px;border:1px solid #e2e8f0;"><strong>%s</strong></td></tr>
                <tr><td style="padding:8px;border:1px solid #e2e8f0;">Avg English Score</td><td style="padding:8px;border:1px solid #e2e8f0;"><strong>%.1f%%</strong></td></tr>
                <tr><td style="padding:8px;border:1px solid #e2e8f0;">Avg Math Score</td><td style="padding:8px;border:1px solid #e2e8f0;"><strong>%.1f%%</strong></td></tr>
                <tr><td style="padding:8px;border:1px solid #e2e8f0;">Overall Readiness</td><td style="padding:8px;border:1px solid #e2e8f0;"><strong>%d%% (%s)</strong></td></tr>
              </table>
              <p style="color:#64748b;font-size:12px;">Keep training hard! — GurkhaYouth Training Center</p>
            </div>
        """.formatted(
                s.getLogMonth(), s.getFullName(), s.getTargetForce(), s.getBatchName(),
                s.getWeeksLogged(), s.getAvgHeaves(), s.getAvgRun800mFormatted(),
                s.getAvgEnglish(), s.getAvgMath(), s.getOverallReadinessPct(), s.getRating()
        );
    }

    private HumDashDtos.ProgressLogItemDto toItemDto(RecruitProgressLog log) {
        return HumDashDtos.ProgressLogItemDto.builder()
                .id(log.getId())
                .weekNumber(log.getWeekNumber())
                .heavesCount(log.getHeavesCount())
                .run800mSeconds(log.getRun800mSeconds())
                .run800mTimeFormatted(formatSeconds(log.getRun800mSeconds()))
                .englishScore(log.getEnglishScore())
                .mathScore(log.getMathScore())
                .remarks(log.getRemarks())
                .loggedAt(log.getLoggedAt())
                .build();
    }
}
