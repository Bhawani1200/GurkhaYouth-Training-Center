package com.gurkhayouth.api.security;

import com.gurkhayouth.api.entity.Admin;
import com.gurkhayouth.api.entity.AdminUser;
import com.gurkhayouth.api.repository.AdminRepository;
import com.gurkhayouth.api.repository.AdminUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminUserDetailsService implements UserDetailsService {

    private final AdminRepository adminRepository;
    private final AdminUserRepository adminUserRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Admin admin = adminRepository.findByEmailIgnoreCase(username).orElse(null);
        if (admin != null) {
            return new User(
                    admin.getEmail(),
                    admin.getPasswordHash(),
                    List.of(new SimpleGrantedAuthority("ROLE_" + admin.getRole()))
            );
        }

        AdminUser adminUser = adminUserRepository.findByUsernameIgnoreCase(username)
                .orElseThrow(() -> new UsernameNotFoundException("Admin not found: " + username));

        return new User(
                adminUser.getUsername(),
                adminUser.getPasswordHash(),
                List.of(new SimpleGrantedAuthority("ROLE_" + adminUser.getRole()))
        );
    }
}
