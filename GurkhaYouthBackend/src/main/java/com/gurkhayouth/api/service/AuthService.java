package com.gurkhayouth.api.service;

import com.gurkhayouth.api.common.BadRequestException;
import com.gurkhayouth.api.common.ResourceNotFoundException;
import com.gurkhayouth.api.dto.AuthDtos;
import com.gurkhayouth.api.entity.Admin;
import com.gurkhayouth.api.entity.RefreshToken;
import com.gurkhayouth.api.repository.AdminRepository;
import com.gurkhayouth.api.repository.RefreshTokenRepository;
import com.gurkhayouth.api.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AdminRepository adminRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @Transactional
    public AuthDtos.AuthResponse login(AuthDtos.LoginRequest request) {
        Admin admin = adminRepository.findByEmailIgnoreCase(request.getEmail().trim())
                .orElseThrow(() -> new BadCredentialsException("Invalid credentials"));

        if (!passwordEncoder.matches(request.getPassword(), admin.getPasswordHash())) {
            throw new BadCredentialsException("Invalid credentials");
        }

        admin.setLastLoginAt(Instant.now());
        adminRepository.save(admin);

        return issueTokens(admin);
    }

    @Transactional
    public AuthDtos.AuthResponse refresh(String rawRefreshToken) {
        if (rawRefreshToken == null || rawRefreshToken.isBlank()) {
            throw new BadRequestException("Refresh token is required");
        }

        String hash = jwtService.sha256(rawRefreshToken);
        RefreshToken existing = refreshTokenRepository.findByTokenHash(hash)
                .orElseThrow(() -> new BadCredentialsException("Invalid refresh token"));

        if (existing.isRevoked() || existing.getExpiresAt().isBefore(Instant.now())) {
            throw new BadCredentialsException("Refresh token expired or revoked");
        }

        // Rotate refresh token
        existing.setRevoked(true);
        refreshTokenRepository.save(existing);

        return issueTokens(existing.getAdmin());
    }

    @Transactional
    public void logout(String rawRefreshToken) {
        if (rawRefreshToken == null || rawRefreshToken.isBlank()) {
            return;
        }
        String hash = jwtService.sha256(rawRefreshToken);
        refreshTokenRepository.findByTokenHash(hash).ifPresent(rt -> {
            rt.setRevoked(true);
            refreshTokenRepository.save(rt);
        });
    }

    public AuthDtos.AdminProfileDto getProfile(String email) {
        Admin admin = adminRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException("Admin not found"));
        return toProfileDto(admin);
    }

    @Transactional
    public void changePassword(String email, AuthDtos.ChangePasswordRequest request) {
        Admin admin = adminRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException("Admin not found"));

        if (!passwordEncoder.matches(request.getCurrentPassword(), admin.getPasswordHash())) {
            throw new BadRequestException("Current password is incorrect");
        }

        admin.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        adminRepository.save(admin);
        refreshTokenRepository.deleteByAdminId(admin.getId());
    }

    private AuthDtos.AuthResponse issueTokens(Admin admin) {
        String accessToken = jwtService.generateAccessToken(admin);
        String rawRefreshToken = jwtService.generateOpaqueRefreshToken();

        RefreshToken refreshToken = RefreshToken.builder()
                .admin(admin)
                .tokenHash(jwtService.sha256(rawRefreshToken))
                .expiresAt(Instant.now().plusMillis(jwtService.getRefreshExpirationMs()))
                .revoked(false)
                .build();
        refreshTokenRepository.save(refreshToken);

        return AuthDtos.AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(rawRefreshToken)
                .accessExpiresInMs(jwtService.getAccessExpirationMs())
                .admin(toProfileDto(admin))
                .build();
    }

    private AuthDtos.AdminProfileDto toProfileDto(Admin admin) {
        return AuthDtos.AdminProfileDto.builder()
                .id(admin.getId())
                .fullName(admin.getFullName())
                .email(admin.getEmail())
                .role(admin.getRole())
                .lastLoginAt(admin.getLastLoginAt())
                .build();
    }
}
