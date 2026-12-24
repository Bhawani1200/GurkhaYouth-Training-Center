package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.common.ApiResponse;
import com.gurkhayouth.api.dto.HumDashDtos;
import com.gurkhayouth.api.entity.Member;
import com.gurkhayouth.api.service.HumDashService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/members")
@RequiredArgsConstructor
public class AdminMemberController {

    private final HumDashService humDashService;

    @GetMapping
    public ApiResponse<List<Member>> listMembers(
            @RequestParam(required = false) String targetForce,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String batchName,
            @RequestParam(required = false) String bloodType,
            @RequestParam(required = false) String gender,
            @RequestParam(required = false) String q
    ) {
        return ApiResponse.ok(humDashService.listMembers(targetForce, status, batchName, bloodType, gender, q));
    }

    @GetMapping("/{id}")
    public ApiResponse<HumDashDtos.MemberDetailDto> getMemberDetail(@PathVariable Long id) {
        return ApiResponse.ok(humDashService.getMemberDetail(id));
    }

    @PostMapping
    public ApiResponse<Member> createMember(@Valid @RequestBody HumDashDtos.MemberRequest req) {
        return ApiResponse.ok("Member added", humDashService.createMember(req));
    }

    @PutMapping("/{id}")
    public ApiResponse<Member> updateMember(
            @PathVariable Long id,
            @Valid @RequestBody HumDashDtos.MemberRequest req
    ) {
        return ApiResponse.ok("Member updated", humDashService.updateMember(id, req));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteMember(@PathVariable Long id) {
        humDashService.deleteMember(id);
        return ApiResponse.ok("Member deleted", null);
    }
}
