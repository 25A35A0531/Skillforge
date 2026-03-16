// src/main/java/com/skillforge/service/CourseMaterialService.java
package com.skillforge.service;

import com.skillforge.entity.Course;
import com.skillforge.entity.CourseMaterial;
import com.skillforge.repository.CourseMaterialRepository;
import com.skillforge.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;


import java.io.IOException;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class CourseMaterialService {

    @Autowired
    private CourseMaterialRepository materialRepo;

    @Autowired
    private CourseRepository courseRepo;

    private final String uploadDir = "uploads/materials"; // folder to store files

    public List<CourseMaterial> uploadMaterials(Long courseId, MultipartFile[] files) throws IOException {
        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        List<CourseMaterial> savedMaterials = new ArrayList<>();

        for (MultipartFile file : files) {
            if (file.isEmpty()) continue;

            // Ensure folder exists
            Files.createDirectories(Paths.get(uploadDir));

            // Save file with unique name
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path filePath = Paths.get(uploadDir, fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            CourseMaterial material = new CourseMaterial();
            material.setCourse(course);
            material.setFileName(file.getOriginalFilename());
            material.setFileUrl("/materials/files/" + fileName); // URL to fetch later
            material.setUploadedAt(LocalDateTime.now());

            savedMaterials.add(materialRepo.save(material));
        }

        return savedMaterials;
    }

    public List<CourseMaterial> getMaterialsByCourse(Long courseId) {
        return materialRepo.findByCourseId(courseId);
    }
}