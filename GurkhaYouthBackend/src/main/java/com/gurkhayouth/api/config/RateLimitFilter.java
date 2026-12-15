package com.gurkhayouth.api.config;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class RateLimitFilter extends OncePerRequestFilter {

    private final Map<String, Bucket> loginBuckets = new ConcurrentHashMap<>();
    private final Map<String, Bucket> inquiryBuckets = new ConcurrentHashMap<>();

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String path = request.getRequestURI();
        String method = request.getMethod();
        String clientIp = resolveClientIp(request);

        if ("POST".equalsIgnoreCase(method) && "/api/v1/auth/login".equals(path)) {
            Bucket bucket = loginBuckets.computeIfAbsent(clientIp, k -> createBucket(10, Duration.ofMinutes(1)));
            if (!bucket.tryConsume(1)) {
                sendTooManyRequests(response, "Too many login attempts. Please wait a minute and try again.");
                return;
            }
        } else if ("POST".equalsIgnoreCase(method) && "/api/v1/public/inquiries".equals(path)) {
            Bucket bucket = inquiryBuckets.computeIfAbsent(clientIp, k -> createBucket(8, Duration.ofMinutes(5)));
            if (!bucket.tryConsume(1)) {
                sendTooManyRequests(response, "Too many inquiry submissions. Please try again in a few minutes.");
                return;
            }
        }

        filterChain.doFilter(request, response);
    }

    private Bucket createBucket(long capacity, Duration period) {
        Bandwidth limit = Bandwidth.builder()
                .capacity(capacity)
                .refillGreedy(capacity, period)
                .build();
        return Bucket.builder().addLimit(limit).build();
    }

    private String resolveClientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }

    private void sendTooManyRequests(HttpServletResponse response, String message) throws IOException {
        response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.getWriter().write("{\"success\":false,\"message\":\"" + message + "\"}");
    }
}
