// package com.skillforge.controller;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.CourseMaterial;
// import com.skillforge.repository.CourseMaterialRepository;
// import com.skillforge.repository.CourseRepository;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.multipart.MultipartFile;

// import java.io.File;
// import java.io.IOException;
// import java.time.LocalDateTime;
// import java.util.ArrayList;
// import java.util.List;

// @RestController
// @RequestMapping("/api/courses")
// public class CourseMaterialController {

//     @Autowired
//     private CourseMaterialRepository materialRepository;

//     @Autowired
//     private CourseRepository courseRepository;

//     // Upload materials for a course
//     @PostMapping("/{courseId}/materials")
//     public List<CourseMaterial> uploadMaterials(
//             @PathVariable Long courseId,
//             @RequestParam("files") MultipartFile[] files
//     ) throws IOException {

//         Course course = courseRepository.findById(courseId)
//                 .orElseThrow(() -> new RuntimeException("Course not found"));

//         List<CourseMaterial> uploadedMaterials = new ArrayList<>();

//         // Folder where files will be stored
//         String uploadDir = "uploads/materials/";
//         File uploadPath = new File(uploadDir);
//         if (!uploadPath.exists()) uploadPath.mkdirs();

//         for (MultipartFile file : files) {
//             String fileName = file.getOriginalFilename();
//             File dest = new File(uploadPath, fileName);
//             file.transferTo(dest);

//             CourseMaterial material = new CourseMaterial();
//             material.setFileName(fileName);
//             material.setFileUrl("/uploads/materials/" + fileName); // serve via static mapping
//             material.setUploadedAt(LocalDateTime.now());
//             material.setCourse(course);

//             materialRepository.save(material);
//             uploadedMaterials.add(material);
//         }

//         return uploadedMaterials;
//     }

//     // Fetch materials of a course
//     @GetMapping("/{courseId}/materials")
//     public List<CourseMaterial> getMaterials(@PathVariable Long courseId) {
//         return materialRepository.findByCourseId(courseId);
//     }
//     @DeleteMapping("/materials/{materialId}")
// public String deleteMaterial(@PathVariable Long materialId) {

//     CourseMaterial material = materialRepository.findById(materialId)
//             .orElseThrow(() -> new RuntimeException("Material not found"));

//     // Delete file from folder
//     String filePath = "uploads/materials/" + material.getFileName();
//     File file = new File(filePath);

//     if(file.exists()) {
//         file.delete();
//     }

//     // Delete from database
//     materialRepository.deleteById(materialId);

//     return "Material deleted successfully";
// }

// }

//2

//working but not going to the uploads folder



// package com.skillforge.controller;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.CourseMaterial;
// import com.skillforge.repository.CourseMaterialRepository;
// import com.skillforge.repository.CourseRepository;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.multipart.MultipartFile;

// import java.io.File;
// import java.io.IOException;
// import java.time.LocalDateTime;
// import java.util.ArrayList;
// import java.util.List;

// @RestController
// @RequestMapping("/api/courses")
// @CrossOrigin(origins = "*")
// public class CourseMaterialController {

//     @Autowired
//     private CourseMaterialRepository materialRepository;

//     @Autowired
//     private CourseRepository courseRepository;

//     // Upload multiple materials for a course
//  @PostMapping("/{courseId}/materials")
// public List<CourseMaterial> uploadMaterials(
//         @PathVariable Long courseId,
//         @RequestParam("files") MultipartFile[] files
// ) throws IOException {

//     Course course = courseRepository.findById(courseId)
//             .orElseThrow(() -> new RuntimeException("Course not found"));

//     List<CourseMaterial> uploadedMaterials = new ArrayList<>();

//     // ✅ Permanent path
//    // String uploadDir = System.getProperty("user.dir") + "/uploads/materials/";
//    //String uploadDir = System.getProperty("user.dir") + "/backend/uploads/materials/"; 
//    String uploadDir = "C:/Users/malle/OneDrive/Desktop/skillforge/backend/uploads/materials/";
//    File folder = new File(uploadDir);
//     if (!folder.exists()) folder.mkdirs();  // create folder

//     for (MultipartFile file : files) {
//         String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
//         File dest = new File(uploadDir + fileName);
//         file.transferTo(dest);  // save file
// System.out.println("Saving to: " + dest.getAbsolutePath());
//         CourseMaterial material = new CourseMaterial();
//         material.setFileName(fileName);
//         material.setFileUrl("/uploads/materials/" + fileName);
//         material.setUploadedAt(LocalDateTime.now());
//         material.setCourse(course);

//         materialRepository.save(material);
//         uploadedMaterials.add(material);
//     }

//     return uploadedMaterials;
// }
    

//     // Fetch all materials of a course
//     @GetMapping("/{courseId}/materials")
//     public List<CourseMaterial> getMaterials(@PathVariable Long courseId) {
//         return materialRepository.findByCourseId(courseId);
//     }

//     // Delete a material
//     @DeleteMapping("/materials/{materialId}")
//     public String deleteMaterial(@PathVariable Long materialId) {

//         CourseMaterial material = materialRepository.findById(materialId)
//                 .orElseThrow(() -> new RuntimeException("Material not found"));

//         // Delete the file from folder
//         //String filePath = System.getProperty("user.dir") + "/uploads/materials/" + material.getFileName();
//         String filePath = "C:/Users/malle/OneDrive/Desktop/skillforge/backend/uploads/materials/" + material.getFileName();
//         File file = new File(filePath);
//         if (file.exists()) {
//             file.delete();
//         }

//         // Delete record from database
//         materialRepository.deleteById(materialId);

//         return "Material deleted successfully";
//     }
// }

package com.skillforge.controller;

import com.skillforge.entity.Course;
import com.skillforge.entity.CourseMaterial;
import com.skillforge.repository.CourseMaterialRepository;
import com.skillforge.repository.CourseRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "*")
public class CourseMaterialController {

    @Autowired
    private CourseMaterialRepository materialRepository;

    @Autowired
    private CourseRepository courseRepository;

    // ✅ MUST MATCH WebConfig
    private final String UPLOAD_DIR =
            "C:/Users/malle/OneDrive/Desktop/skillforge/backend/uploads/materials/";

    /* ================= UPLOAD ================= */

    @PostMapping("/{courseId}/materials")
    public List<CourseMaterial> uploadMaterials(
            @PathVariable Long courseId,
            @RequestParam("files") MultipartFile[] files
    ) throws IOException {

        System.out.println("🚀 Upload API called...");

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        File folder = new File(UPLOAD_DIR);

        if (!folder.exists()) {
            boolean created = folder.mkdirs();
            System.out.println("📁 Folder created: " + created);
        }

        System.out.println("📂 Upload directory: " + folder.getAbsolutePath());

        List<CourseMaterial> list = new ArrayList<>();

        for (MultipartFile file : files) {

            if (file.isEmpty()) {
                System.out.println("❌ Skipping empty file");
                continue;
            }

            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

            File dest = new File(folder, fileName);

            // 🔥 DEBUG LOGS
            System.out.println("📥 Incoming file: " + file.getOriginalFilename());
            System.out.println("💾 Saving to: " + dest.getAbsolutePath());

            file.transferTo(dest);

            System.out.println("✅ File saved successfully!");

            CourseMaterial material = new CourseMaterial();
            material.setFileName(fileName);

            // ✅ must match WebConfig
            material.setFileUrl("/uploads/materials/" + fileName);

            material.setUploadedAt(LocalDateTime.now());
            material.setCourse(course);

            materialRepository.save(material);

            System.out.println("🗄️ Saved to DB: " + fileName);

            list.add(material);
        }

        System.out.println("🎯 Upload completed. Total files: " + list.size());

        return list;
    }

    /* ================= GET ================= */

    @GetMapping("/{courseId}/materials")
    public List<CourseMaterial> getMaterials(@PathVariable Long courseId) {

        System.out.println("📡 Fetching materials for courseId: " + courseId);

        return materialRepository.findByCourseId(courseId);
    }

    /* ================= DELETE ================= */

    @DeleteMapping("/materials/{id}")
    public String deleteMaterial(@PathVariable Long id) {

        System.out.println("🗑️ Delete request for material ID: " + id);

        CourseMaterial material = materialRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Material not found"));

        File file = new File(UPLOAD_DIR + material.getFileName());

        if (file.exists()) {
            file.delete();
            System.out.println("🧹 File deleted from folder");
        } else {
            System.out.println("⚠️ File not found in folder");
        }

        materialRepository.deleteById(id);

        System.out.println("🗄️ Deleted from DB");

        return "Deleted successfully";
    }
}