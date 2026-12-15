package com.gurkhayouth.api.common;

import org.owasp.html.PolicyFactory;
import org.owasp.html.Sanitizers;
import org.springframework.stereotype.Service;

@Service
public class HtmlSanitizerService {

    private final PolicyFactory policy = Sanitizers.FORMATTING
            .and(Sanitizers.BLOCKS)
            .and(Sanitizers.LINKS)
            .and(Sanitizers.TABLES)
            .and(Sanitizers.IMAGES);

    public String sanitize(String untrustedHtml) {
        if (untrustedHtml == null) {
            return null;
        }
        return policy.sanitize(untrustedHtml);
    }
}
