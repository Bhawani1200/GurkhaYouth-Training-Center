package com.gurkhayouth.api.config;

import com.gurkhayouth.api.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class AdminPasswordBootstrap implements CommandLineRunner {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        adminRepository.findByEmailIgnoreCase("admin@gurkhayouth.com.np").ifPresent(admin -> {
            if (!passwordEncoder.matches("Admin@12345", admin.getPasswordHash())
                    && admin.getLastLoginAt() == null) {
                admin.setPasswordHash(passwordEncoder.encode("Admin@12345"));
                adminRepository.save(admin);
                log.info("Initialized default admin credentials for admin@gurkhayouth.com.np");
            }
        });
    }
}
