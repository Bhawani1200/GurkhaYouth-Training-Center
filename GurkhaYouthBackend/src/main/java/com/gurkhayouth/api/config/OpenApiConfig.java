package com.gurkhayouth.api.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI gurkhaYouthOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("GurkhaYouth Training Center API")
                        .version("1.0.0")
                        .description("REST API for GurkhaYouth public website, Weekly Practice Questions portal, and Protected Admin CMS.")
                        .contact(new Contact().name("GurkhaYouth Tech").email("info@gurkhayouth.com.np")))
                .addSecurityItem(new SecurityRequirement().addList("bearerAuth"))
                .components(new Components()
                        .addSecuritySchemes("bearerAuth",
                                new SecurityScheme()
                                        .name("bearerAuth")
                                        .type(SecurityScheme.Type.HTTP)
                                        .scheme("bearer")
                                        .bearerFormat("JWT")));
    }
}
