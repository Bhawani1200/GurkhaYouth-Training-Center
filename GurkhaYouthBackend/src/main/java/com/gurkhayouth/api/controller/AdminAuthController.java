package com.gurkhayouth.api.controller;

import com.gurkhayouth.api.entity.AdminUser;
import com.gurkhayouth.api.repository.AdminUserRepository;
import com.gurkhayouth.api.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin/auth")
@RequiredArgsConstructor
public class AdminAuthController {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public record AdminAuthRequest(String username, String password) {}

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody AdminAuthRequest request) {
        String username = request != null && request.username() != null ? request.username().trim() : "";
        String password = request != null && request.password() != null ? request.password() : "";

        if (username.length() < 3) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Username must be at least 3 characters."
            ));
        }
        if (password.length() < 6) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Password must be at least 6 characters."
            ));
        }
        if (adminUserRepository.existsByUsernameIgnoreCase(username)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of(
                    "success", false,
                    "message", "Username is already registered."
            ));
        }

        AdminUser user = AdminUser.builder()
                .username(username)
                .passwordHash(passwordEncoder.encode(password))
                .role("ADMIN")
                .build();
        AdminUser saved = adminUserRepository.save(user);

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "success", true,
                "message", "Admin registered successfully.",
                "username", saved.getUsername(),
                "role", saved.getRole()
        ));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AdminAuthRequest request) {
        String username = request != null && request.username() != null ? request.username().trim() : "";
        String password = request != null && request.password() != null ? request.password() : "";

        if (username.isBlank() || password.isBlank()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                    "success", false,
                    "message", "Username and password are required."
            ));
        }

        AdminUser user = adminUserRepository.findByUsernameIgnoreCase(username).orElse(null);
        if (user == null || !passwordEncoder.matches(password, user.getPasswordHash())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                    "success", false,
                    "message", "Invalid username or password."
            ));
        }

        String token = jwtService.generateTokenForAdminUser(user);
        return ResponseEntity.ok(Map.of(
                "token", token,
                "username", user.getUsername(),
                "role", user.getRole()
        ));
    }
}
