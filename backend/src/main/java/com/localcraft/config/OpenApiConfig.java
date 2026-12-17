package com.localcraft.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI localCraftOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("LocalCraft Templates API")
                        .version("1.0.0")
                        .description("REST API for LocalCraft Templates platform covering business categories, website templates, dental appointments, general contact enquiries, and website customization requests.")
                        .contact(new Contact()
                                .name("LocalCraft Studio (Hyderabad)")
                                .email("hello@localcraft.example")));
    }
}
