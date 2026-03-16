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






package com.skillforge.controller;

import com.skillforge.entity.Course;
import com.skillforge.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "http://localhost:3000")
public class CourseController {

    @Autowired
    private CourseService courseService;

    @PostMapping
    public Course createCourse(@RequestBody Course course) {
        return courseService.saveCourse(course);
    }

    @GetMapping
    public List<Course> getAllCourses() {
        return courseService.getAllCourses();
    }

    @GetMapping("/{id}")
    public Course getCourse(@PathVariable Long id) {
        return courseService.getCourseById(id);
    }

    @PutMapping("/{id}")
    public Course updateCourse(@PathVariable Long id, @RequestBody Course course) {
        return courseService.updateCourse(id, course);
    }

    @DeleteMapping("/{id}")
    public void deleteCourse(@PathVariable Long id) {
        courseService.deleteCourse(id);
    }
}