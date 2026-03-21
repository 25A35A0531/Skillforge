package com.skillforge.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
registry.addResourceHandler("/uploads/materials/**")
        .addResourceLocations("file:///C:/Users/malle/OneDrive/Desktop/skillforge/backend/uploads/materials/");
    }
}
