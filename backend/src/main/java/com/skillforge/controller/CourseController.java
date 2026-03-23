// package com.skillforge.controller;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// import com.skillforge.entity.Course;
// import com.skillforge.service.CourseService;

// @RestController
// @RequestMapping("/api/courses")
// @CrossOrigin(origins = "http://localhost:3000")
// public class CourseController {

//     @Autowired
//     private CourseService courseService;

//     @PostMapping
//     public Course createCourse(@RequestBody Course course) {
//         return courseService.saveCourse(course);
//     }

//     @GetMapping
//     public List<Course> getCourses() {
//         return courseService.getAllCourses();
//     }

//     @GetMapping("/{id}")
//     public Course getCourse(@PathVariable Long id) {
//         return courseService.getCourseById(id);
//     }

//     @DeleteMapping("/{id}")
//     public void deleteCourse(@PathVariable Long id) {
//         courseService.deleteCourse(id);
//     }
// }



// package com.skillforge.controller;

// import com.skillforge.entity.Course;
// import com.skillforge.service.CourseService;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// @RestController
// @RequestMapping("/api/courses")
// @CrossOrigin(origins = "http://localhost:3000")
// public class CourseController {

//     @Autowired
//     private CourseService courseService;

//     // Create course
//     @PostMapping
//     public Course createCourse(@RequestBody Course course) {
//         return courseService.saveCourse(course);
//     }

//     // Get all courses
//     @GetMapping
//     public List<Course> getAllCourses() {
//         return courseService.getAllCourses();
//     }

//     // Get single course
//     @GetMapping("/{id}")
//     public Course getCourse(@PathVariable Long id) {
//         return courseService.getCourseById(id);
//     }

//     // ✅ ADD THIS (Update Course)
//     @PutMapping("/{id}")
//     public Course updateCourse(@PathVariable Long id, @RequestBody Course course) {
//         return courseService.updateCourse(id, course);
//     }

//     // Delete course
//     @DeleteMapping("/{id}")
//     public void deleteCourse(@PathVariable Long id) {
//         courseService.deleteCourse(id);
//     }
// }


// package com.skillforge.controller;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.CourseMaterial;
// import com.skillforge.service.CourseService;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.multipart.MultipartFile;

// import java.io.File;
// import java.io.IOException;
// import java.time.LocalDateTime;
// import java.util.List;

// @RestController
// @RequestMapping("/api/courses")
// @CrossOrigin(origins = "http://localhost:3000")
// public class CourseController {

//     @Autowired
//     private CourseService courseService;

//     // 1️⃣ Create course with optional file uploads
//     @PostMapping
//     public Course createCourse(
//             @ModelAttribute Course course,
//             @RequestParam(value = "files", required = false) MultipartFile[] files
//     ) throws IOException {

//         // Save course first
//         Course savedCourse = courseService.saveCourse(course);

//         // Handle files
//         if (files != null && files.length > 0) {
//             String uploadDir = System.getProperty("user.dir") + "/uploads/materials/";
//             File folder = new File(uploadDir);
//             if (!folder.exists()) folder.mkdirs();

//             for (MultipartFile file : files) {
//                 String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
//                 File dest = new File(uploadDir + fileName);
//                 file.transferTo(dest);

//                 CourseMaterial material = new CourseMaterial();
//                 material.setCourse(savedCourse);
//                 material.setFileName(fileName);
//                 material.setFileUrl("/uploads/materials/" + fileName);
//                 material.setUploadedAt(LocalDateTime.now());
//                 courseService.saveCourseMaterial(material);
//             }
//         }

//         return savedCourse;
//     }

//     // 2️⃣ Get all courses
//     @GetMapping
//     public List<Course> getAllCourses() {
//         return courseService.getAllCourses();
//     }

//     // 3️⃣ Get single course by ID
//     @GetMapping("/{id}")
//     public Course getCourse(@PathVariable Long id) {
//         return courseService.getCourseById(id);
//     }

//     // 4️⃣ Update course
//     @PutMapping("/{id}")
//     public Course updateCourse(@PathVariable Long id, @RequestBody Course course) {
//         return courseService.updateCourse(id, course);
//     }

//     // 5️⃣ Delete course
//     @DeleteMapping("/{id}")
//     public void deleteCourse(@PathVariable Long id) {
//         courseService.deleteCourse(id);
//     }
// }





// package com.skillforge.controller;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.CourseMaterial;
// import com.skillforge.service.CourseService;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.multipart.MultipartFile;

// import java.io.File;
// import java.io.IOException;
// import java.time.LocalDateTime;
// import java.util.List;

// @RestController
// @RequestMapping("/api/courses")
// @CrossOrigin(origins = "http://localhost:3000")
// public class CourseController {

//     @Autowired
//     private CourseService courseService;

//     // ✅ Create course with optional file uploads
//     @PostMapping(consumes = {"multipart/form-data"})
//     public Course createCourse(
//             @RequestPart("course") Course course,
//             @RequestPart(value = "files", required = false) MultipartFile[] files
//     ) throws IOException {

//         // Save course first
//         Course savedCourse = courseService.saveCourse(course);

//         // Handle file uploads
//         if (files != null && files.length > 0) {

//             String uploadDir = System.getProperty("user.dir") + "/uploads/materials/";
//             File folder = new File(uploadDir);
//             if (!folder.exists()) folder.mkdirs();

//             for (MultipartFile file : files) {

//                 String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
//                 File dest = new File(uploadDir + fileName);

//                 file.transferTo(dest);

//                 CourseMaterial material = new CourseMaterial();
//                 material.setCourse(savedCourse);
//                 material.setFileName(fileName);
//                 material.setFileUrl("/uploads/materials/" + fileName);
//                 material.setUploadedAt(LocalDateTime.now());

//                 courseService.saveCourseMaterial(material);
//             }
//         }

//         return savedCourse;
//     }

//     // ✅ Get all courses
//     @GetMapping
//     public List<Course> getAllCourses() {
//         return courseService.getAllCourses();
//     }

//     // ✅ Get single course
//     @GetMapping("/{id}")
//     public Course getCourse(@PathVariable Long id) {
//         return courseService.getCourseById(id);
//     }

//     // ✅ Update course
//     @PutMapping("/{id}")
//     public Course updateCourse(@PathVariable Long id, @RequestBody Course course) {
//         return courseService.updateCourse(id, course);
//     }

//     // ✅ Delete course
//     @DeleteMapping("/{id}")
//     public void deleteCourse(@PathVariable Long id) {
//         courseService.deleteCourse(id);
//     }
// }



//this is chamging to modfyfing


// package com.skillforge.controller;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.CourseMaterial;
// import com.skillforge.service.CourseService;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.multipart.MultipartFile;

// import java.util.ArrayList;
// import java.util.List;

// @RestController
// @RequestMapping("/api/courses")
// @CrossOrigin(origins = "http://localhost:3000")
// public class CourseController {

//     @Autowired
//     private CourseService courseService;

//     // ✅ CREATE COURSE + FILE UPLOAD
//     @PostMapping(consumes = {"multipart/form-data"})
//     public ResponseEntity<?> createCourse(
//             @RequestPart("course") Course course,
//             @RequestPart(value = "files", required = false) MultipartFile[] files) {

//         List<CourseMaterial> materials = new ArrayList<>();

//         if (files != null) {
//             for (MultipartFile file : files) {
//                 try {
//                     String fileName = file.getOriginalFilename();
//                     String filePath = "uploads/" + fileName;

//                     // ✅ Save file to folder
//                     file.transferTo(new java.io.File(filePath));

//                     // ✅ Create material object
//                     CourseMaterial material = new CourseMaterial();
//                     material.setFileName(fileName);
//                     material.setFileUrl(filePath);

//                     materials.add(material);

//                 } catch (Exception e) {
//                     e.printStackTrace();
//                 }
//             }
//         }

//         Course savedCourse = courseService.saveCourse(course, materials);

//         return ResponseEntity.ok(savedCourse);
//     }

//     // ✅ GET ALL COURSES
//     @GetMapping
//     public List<Course> getAllCourses() {
//         return courseService.getAllCourses();
//     }

//     // ✅ GET COURSE BY ID
//     @GetMapping("/{id}")
//     public Course getCourse(@PathVariable Long id) {
//         return courseService.getCourseById(id);
//     }

//     // ✅ UPDATE COURSE
//     @PutMapping("/{id}")
//     public Course updateCourse(@PathVariable Long id, @RequestBody Course course) {
//         return courseService.updateCourse(id, course);
//     }

//     // ✅ DELETE COURSE
//     @DeleteMapping("/{id}")
//     public void deleteCourse(@PathVariable Long id) {
//         courseService.deleteCourse(id);
//     }
// }



//working for upload files in uploads


// package com.skillforge.controller;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.CourseMaterial;
// import com.skillforge.service.CourseService;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.MediaType;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.multipart.MultipartFile;

// import java.io.File;
// import java.time.LocalDateTime;
// import java.util.ArrayList;
// import java.util.List;

// @RestController
// @RequestMapping("/api/courses")
// @CrossOrigin(origins = "http://localhost:3000")
// public class CourseController {

//     @Autowired
//     private CourseService courseService;

//     // ✅ CORRECT PLACE (class level)
//    // Controller
// private static final String UPLOAD_DIR = "C:/Users/malle/OneDrive/Desktop/skillforge/backend/uploads/materials/";

//     // ✅ CREATE COURSE + FILE UPLOAD
//    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
// public ResponseEntity<?> createCourse(
//         @RequestPart("course") Course course,
//         @RequestPart(value = "files", required = false) MultipartFile[] files) {

//     try {

//         System.out.println("🔥 API HIT");

//         List<CourseMaterial> materials = new ArrayList<>();

//         File folder = new File(UPLOAD_DIR);
//         if (!folder.exists()) {
//             folder.mkdirs();
//             System.out.println("📁 Folder created");
//         }

//         if (files == null) {
//             System.out.println("❌ files is NULL");
//         } else {
//             System.out.println("✅ files length: " + files.length);
//         }

//         if (files != null) {
//             for (MultipartFile file : files) {

//                 System.out.println("📄 File: " + file.getOriginalFilename());
//                 System.out.println("📦 Size: " + file.getSize());

//                 if (file.isEmpty()) {
//                     System.out.println("❌ File is EMPTY");
//                     continue;
//                 }

//                 String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

//              String filePath = UPLOAD_DIR + fileName;

//                 System.out.println("💾 Saving to: " + filePath);

//                 File dest = new File(filePath);
//                 dest.getParentFile().mkdirs();

//                 file.transferTo(dest);

//                 System.out.println("✅ SAVED!");

//                 CourseMaterial material = new CourseMaterial();
//                 material.setFileName(fileName);
//                 material.setFileUrl("/uploads/materials/" + fileName);
//                 material.setUploadedAt(LocalDateTime.now());

//                 materials.add(material);
//             }
//         }

//         if (course.getCreatedAt() == null) {
//             course.setCreatedAt(LocalDateTime.now());
//         }

//         Course savedCourse = courseService.saveCourse(course, materials);

//         return ResponseEntity.ok(savedCourse);

//     } catch (Exception e) {
//         e.printStackTrace();
//         return ResponseEntity.badRequest().body("Error saving course");
//     }
// }
//     // ✅ GET ALL COURSES
//     @GetMapping
//     public List<Course> getAllCourses() {
//         return courseService.getAllCourses();
//     }

//     // ✅ GET COURSE BY ID
//     @GetMapping("/{id}")
//     public Course getCourse(@PathVariable Long id) {
//         return courseService.getCourseById(id);
//     }

//     // ✅ UPDATE COURSE
//     @PutMapping("/{id}")
//     public Course updateCourse(@PathVariable Long id, @RequestBody Course course) {
//         return courseService.updateCourse(id, course);
//     }

//     // ✅ DELETE COURSE
//     @DeleteMapping("/{id}")
//     public void deleteCourse(@PathVariable Long id) {
//         courseService.deleteCourse(id);
//     }

//     // ✅ ENROLL API
//     @PostMapping("/{id}/enroll")
//     public ResponseEntity<?> enroll(@PathVariable Long id) {
//         courseService.incrementEnrollment(id);
//         return ResponseEntity.ok("Enrolled Successfully");
//     }
// }



//creating ew for edintg 
// package com.skillforge.controller;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.CourseMaterial;
// import com.skillforge.service.CourseService;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.MediaType;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.multipart.MultipartFile;

// import java.io.File;
// import java.util.ArrayList;
// import java.util.List;

// @RestController
// @RequestMapping("/api/courses")
// @CrossOrigin(origins = "*")
// public class CourseController {

//     @Autowired
//     private CourseService courseService;

//     // ✅ CREATE COURSE WITH FILES
//     @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
//     public Course createCourse(
//             @RequestPart("course") Course course,
//             @RequestPart(value = "files", required = false) List<MultipartFile> files
//     ) {

//         List<CourseMaterial> materials = new ArrayList<>();

//         // ✅ Handle file uploads
//         if (files != null) {
//             for (MultipartFile file : files) {

//                 try {
//                     String uploadDir = "uploads/";
//                     File dir = new File(uploadDir);
//                     if (!dir.exists()) dir.mkdirs();

//                     String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
//                     String filePath = uploadDir + fileName;

//                     file.transferTo(new File(filePath));

//                     CourseMaterial material = new CourseMaterial();
//                     material.setFileName(fileName);
//                     material.setFileUrl(filePath);

//                     materials.add(material);

//                 } catch (Exception e) {
//                     throw new RuntimeException("File upload failed: " + e.getMessage());
//                 }
//             }
//         }

//         return courseService.saveCourse(course, materials);
//     }

//     // ✅ GET ALL COURSES
//     @GetMapping
//     public List<Course> getAllCourses() {
//         return courseService.getAllCourses();
//     }

//     // ✅ GET BY ID
//     @GetMapping("/{id}")
//     public Course getCourse(@PathVariable Long id) {
//         return courseService.getCourseById(id);
//     }

//     // ✅ UPDATE COURSE
//     @PutMapping("/{id}")
//     public Course updateCourse(
//             @PathVariable Long id,
//             @RequestBody Course course
//     ) {
//         return courseService.updateCourse(id, course);
//     }

//     // ✅ DELETE
//     @DeleteMapping("/{id}")
//     public String deleteCourse(@PathVariable Long id) {
//         courseService.deleteCourse(id);
//         return "Course deleted successfully";
//     }
// }




//working for enroll execept it all are working


// package com.skillforge.controller;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.CourseMaterial;
// import com.skillforge.service.CourseService;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.MediaType;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.multipart.MultipartFile;

// import java.io.File;
// import java.time.LocalDateTime;
// import java.util.ArrayList;
// import java.util.List;

// @RestController
// @RequestMapping("/api/courses")
// @CrossOrigin(origins = "http://localhost:3000")
// public class CourseController {

//     @Autowired
//     private CourseService courseService;

//     private static final String UPLOAD_DIR =
//             "C:/Users/malle/OneDrive/Desktop/skillforge/backend/uploads/materials/";

//     // ================= CREATE =================
//     @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
//     public ResponseEntity<?> createCourse(
//             @RequestPart("course") Course course,
//             @RequestPart(value = "files", required = false) MultipartFile[] files) {

//         try {

//             List<CourseMaterial> materials = new ArrayList<>();

//             File folder = new File(UPLOAD_DIR);
//             if (!folder.exists()) folder.mkdirs();

//             if (files != null) {
//                 for (MultipartFile file : files) {

//                     if (file.isEmpty()) continue;

//                     String cleanName = file.getOriginalFilename()
//                             .replaceAll("[^a-zA-Z0-9\\.\\-]", "_");

//                     String fileName = System.currentTimeMillis() + "_" + cleanName;

//                     File dest = new File(UPLOAD_DIR, fileName);

//                     System.out.println("Saving to: " + dest.getAbsolutePath());

//                     file.transferTo(dest);

//                     CourseMaterial material = new CourseMaterial();
//                     material.setFileName(fileName);
//                     material.setFileUrl("/uploads/materials/" + fileName);
//                     material.setUploadedAt(LocalDateTime.now());

//                     materials.add(material);
//                 }
//             }

//             if (course.getCreatedAt() == null) {
//                 course.setCreatedAt(LocalDateTime.now());
//             }

//             Course savedCourse = courseService.saveCourse(course, materials);

//             return ResponseEntity.ok(savedCourse);

//         } catch (Exception e) {
//             e.printStackTrace();
//             return ResponseEntity.badRequest().body("Error saving course");
//         }
//     }

//     // ================= UPDATE =================
//     @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
//     public ResponseEntity<?> updateCourse(
//             @PathVariable Long id,
//             @RequestPart("course") Course course,
//             @RequestPart(value = "files", required = false) MultipartFile[] files) {

//         try {

//             Course updated = courseService.updateCourseWithFiles(id, course, files);

//             return ResponseEntity.ok(updated);

//         } catch (Exception e) {
//             e.printStackTrace();
//             return ResponseEntity.badRequest().body("Update failed");
//         }
//     }

//     // ================= GET =================
//     @GetMapping
//     public List<Course> getAllCourses() {
//         return courseService.getAllCourses();
//     }

//     @GetMapping("/{id}")
//     public Course getCourse(@PathVariable Long id) {
//         return courseService.getCourseById(id);
//     }

//     // ================= DELETE =================
//     @DeleteMapping("/{id}")
//     public void deleteCourse(@PathVariable Long id) {
//         courseService.deleteCourse(id);
//     }

//     // ================= ENROLL =================
//     @PostMapping("/{id}/enroll")
//     public ResponseEntity<?> enroll(@PathVariable Long id) {
//         courseService.incrementEnrollment(id);
//         return ResponseEntity.ok("Enrolled Successfully");
//     }
// }




package com.skillforge.controller;

import com.skillforge.entity.Course;
import com.skillforge.entity.CourseMaterial;
import com.skillforge.service.CourseService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "http://localhost:3000")
public class CourseController {

    @Autowired
    private CourseService courseService;

    private static final String UPLOAD_DIR =
            "C:/Users/malle/OneDrive/Desktop/skillforge/backend/uploads/materials/";

    // ================= CREATE =================
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> createCourse(
            @RequestPart("course") Course course,
            @RequestPart(value = "files", required = false) MultipartFile[] files) {

        try {
            List<CourseMaterial> materials = new ArrayList<>();

            File folder = new File(UPLOAD_DIR);
            if (!folder.exists()) folder.mkdirs();

            if (files != null) {
                for (MultipartFile file : files) {

                    if (file.isEmpty()) continue;

                    String cleanName = file.getOriginalFilename()
                            .replaceAll("[^a-zA-Z0-9\\.\\-]", "_");

                    String fileName = System.currentTimeMillis() + "_" + cleanName;

                    File dest = new File(UPLOAD_DIR, fileName);
                    file.transferTo(dest);

                    CourseMaterial material = new CourseMaterial();
                    material.setFileName(fileName);
                    material.setFileUrl("/uploads/materials/" + fileName);
                    material.setUploadedAt(LocalDateTime.now());

                    materials.add(material);
                }
            }

            if (course.getCreatedAt() == null) {
                course.setCreatedAt(LocalDateTime.now());
            }

            Course savedCourse = courseService.saveCourse(course, materials);

            return ResponseEntity.ok(savedCourse);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error saving course");
        }
    }

    // ================= UPDATE =================
    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> updateCourse(
            @PathVariable Long id,
            @RequestPart("course") Course course,
            @RequestPart(value = "files", required = false) MultipartFile[] files) {

        try {
            Course updated = courseService.updateCourseWithFiles(id, course, files);
            return ResponseEntity.ok(updated);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Update failed");
        }
    }

    // ================= GET =================
    @GetMapping
    public List<Course> getAllCourses() {
        return courseService.getAllCourses();
    }

    @GetMapping("/{id}")
    public Course getCourse(@PathVariable Long id) {
        return courseService.getCourseById(id);
    }

    // ================= DELETE =================
    @DeleteMapping("/{id}")
    public void deleteCourse(@PathVariable Long id) {
        courseService.deleteCourse(id);
    }

    // ================= ENROLL (FIXED ✅)
    @PostMapping("/{id}/enroll")
    public ResponseEntity<?> enroll(
            @PathVariable Long id,
            @RequestParam Long userId
    ) {
        String response = courseService.enrollStudent(id, userId);
        return ResponseEntity.ok(response);
    }
    // ================= GET ENROLLED STUDENTS =================
@GetMapping("/{courseId}/students")
public ResponseEntity<?> getStudents(@PathVariable Long courseId) {
    return ResponseEntity.ok(courseService.getStudentsByCourse(courseId));
}
}