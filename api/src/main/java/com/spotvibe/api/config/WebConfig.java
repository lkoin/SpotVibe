package com.spotvibe.api.config;

import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    private static final Logger log = LoggerFactory.getLogger(WebConfig.class);

    @Value("${app.upload-dir:uploads/avatars}")
    private String uploadDir;

    private Path absoluteUploadDir;

    @PostConstruct
    void init() throws IOException {
        absoluteUploadDir = Paths.get(uploadDir).toAbsolutePath().normalize();
        Files.createDirectories(absoluteUploadDir);
        log.info("Avatar upload directory: {}", absoluteUploadDir);
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/uploads/avatars/**")
                .addResourceLocations("file:" + absoluteUploadDir + "/")
                .setCachePeriod(3600);
    }
}
