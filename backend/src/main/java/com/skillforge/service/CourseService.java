// package com.skillforge.service;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import java.util.List;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.Module;
// import com.skillforge.entity.Lesson;
// import com.skillforge.repository.CourseRepository;

// @Service
// public class CourseService {

//     @Autowired
//     private CourseRepository courseRepository;

//     public Course saveCourse(Course course) {

//         if (course.getModules() != null) {

//             for (Module module : course.getModules()) {

//                 module.setCourse(course);

//                 if (module.getLessons() != null) {

//                     for (Lesson lesson : module.getLessons()) {

//                         lesson.setModule(module);

//                     }

//                 }

//             }

//         }

//         return courseRepository.save(course);

//     }

//     public List<Course> getAllCourses() {
//         return courseRepository.findAll();
//     }

//     public Course getCourseById(Long id) {
//         return courseRepository.findById(id).orElse(null);
//     }

//     public void deleteCourse(Long id) {
//         courseRepository.deleteById(id);
//     }
// }

// package com.skillforge.service;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.Module;
// import com.skillforge.entity.Lesson;
// import com.skillforge.repository.CourseRepository;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import java.util.List;

// @Service
// public class CourseService {

//     @Autowired
//     private CourseRepository courseRepository;

//     public Course saveCourse(Course course) {

//         if (course.getModules() != null) {

//             for (Module module : course.getModules()) {

//                 module.setCourse(course);

//                 if (module.getLessons() != null) {

//                     for (Lesson lesson : module.getLessons()) {

//                         lesson.setModule(module);

//                     }

//                 }
//             }
//         }

//         return courseRepository.save(course);
//     }

//     public List<Course> getAllCourses() {
//         return courseRepository.findAll();
//     }

//     // public Course getCourseById(Long id) {
//     //     return courseRepository.findById(id)
//     //             .orElseThrow(() -> new RuntimeException("Course not found"));
//     // }
//      public Course getCourseById(Long id) {
//         return courseRepository.findById(id).orElse(null);
//     }


//     public Course updateCourse(Long id, Course updatedCourse) {

//         Course course = getCourseById(id);

//         course.setTitle(updatedCourse.getTitle());
//         course.setDescription(updatedCourse.getDescription());
//         course.setCategory(updatedCourse.getCategory());
//         course.setPrice(updatedCourse.getPrice());
//         course.setStatus(updatedCourse.getStatus());

//         return courseRepository.save(course);
//     }

//     public void deleteCourse(Long id) {
//         courseRepository.deleteById(id);
//     }
// }


//1

// package com.skillforge.service;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.Module;
// import com.skillforge.entity.Lesson;
// import com.skillforge.entity.CourseMaterial;
// import com.skillforge.repository.CourseRepository;
// import com.skillforge.repository.CourseMaterialRepository;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import java.util.List;

// @Service
// public class CourseService {

//     @Autowired
//     private CourseRepository courseRepository;

//     @Autowired
//     private CourseMaterialRepository materialRepository;

//     // Save course along with modules and lessons
//     public Course saveCourse(Course course) {

//         if (course.getModules() != null) {
//             for (Module module : course.getModules()) {
//                 module.setCourse(course);

//                 if (module.getLessons() != null) {
//                     for (Lesson lesson : module.getLessons()) {
//                         lesson.setModule(module);
//                     }
//                 }
//             }
//         }

//         return courseRepository.save(course);
//     }

//     // Save individual course material
//     public void saveCourseMaterial(CourseMaterial material) {
//         materialRepository.save(material);
//     }

//     // Get all courses
//     public List<Course> getAllCourses() {
//         return courseRepository.findAll();
//     }

//     // Get single course by ID
//     public Course getCourseById(Long id) {
//         return courseRepository.findById(id).orElse(null);
//     }

//     // Update course along with modules and lessons
//     public Course updateCourse(Long id, Course updatedCourse) {

//         Course course = getCourseById(id);

//         if (course == null) {
//             throw new RuntimeException("Course not found");
//         }

//         // Update basic fields
//         course.setTitle(updatedCourse.getTitle());
//         course.setDescription(updatedCourse.getDescription());
//         course.setCategory(updatedCourse.getCategory());
//         course.setPrice(updatedCourse.getPrice());
//         course.setStatus(updatedCourse.getStatus());
//         course.setLevel(updatedCourse.getLevel());
//         course.setIcon(updatedCourse.getIcon());

//         // Clear old modules
//         course.getModules().clear();

//         if (updatedCourse.getModules() != null) {
//             for (Module module : updatedCourse.getModules()) {
//                 module.setCourse(course);

//                 if (module.getLessons() != null) {
//                     for (Lesson lesson : module.getLessons()) {
//                         lesson.setModule(module);
//                     }
//                 }

//                 course.getModules().add(module);
//             }
//         }

//         return courseRepository.save(course);
//     }

//     // Delete course
//     public void deleteCourse(Long id) {
//         courseRepository.deleteById(id);
//     }
// }



//2


//working for uloading files

// package com.skillforge.service;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.Module;
// import com.skillforge.entity.Lesson;
// import com.skillforge.entity.CourseMaterial;
// import com.skillforge.repository.CourseRepository;
// import com.skillforge.repository.CourseMaterialRepository;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import java.util.List;

// @Service
// public class CourseService {

//     @Autowired
//     private CourseRepository courseRepository;

//     @Autowired
//     private CourseMaterialRepository materialRepository;

//     // ✅ SAVE COURSE + MATERIALS
//     public Course saveCourse(Course course, List<CourseMaterial> materials) {

//         // ✅ Set relationships
//         if (course.getModules() != null) {
//             for (Module module : course.getModules()) {
//                 module.setCourse(course);

//                 if (module.getLessons() != null) {
//                     for (Lesson lesson : module.getLessons()) {
//                         lesson.setModule(module);
//                     }
//                 }
//             }
//         }

//         // ✅ Save course first
//         Course savedCourse = courseRepository.save(course);

//         // ✅ Save materials
//         if (materials != null) {
//             for (CourseMaterial material : materials) {
//                 material.setCourse(savedCourse);
//                 materialRepository.save(material);
//             }
//         }

//         return savedCourse;
//     }

//     // ✅ GET ALL
//     public List<Course> getAllCourses() {
//         return courseRepository.findAll();
//     }

//     // ✅ GET BY ID
//     public Course getCourseById(Long id) {
//         return courseRepository.findById(id).orElse(null);
//     }

//     // ✅ UPDATE
//     public Course updateCourse(Long id, Course updatedCourse) {

//         Course course = getCourseById(id);

//         if (course == null) {
//             throw new RuntimeException("Course not found");
//         }

//         course.setTitle(updatedCourse.getTitle());
//         course.setDescription(updatedCourse.getDescription());
//         course.setCategory(updatedCourse.getCategory());
//         course.setStatus(updatedCourse.getStatus());
//         course.setLevel(updatedCourse.getLevel());
//         course.setIcon(updatedCourse.getIcon());

//         // ✅ Reset modules
//         course.getModules().clear();

//         if (updatedCourse.getModules() != null) {
//             for (Module module : updatedCourse.getModules()) {
//                 module.setCourse(course);

//                 if (module.getLessons() != null) {
//                     for (Lesson lesson : module.getLessons()) {
//                         lesson.setModule(module);
//                     }
//                 }

//                 course.getModules().add(module);
//             }
//         }

//         return courseRepository.save(course);
//     }

//     // ✅ DELETE
//     public void deleteCourse(Long id) {
//         courseRepository.deleteById(id);
//     }

//     // ✅ ENROLL FEATURE 🔥
//     public void incrementEnrollment(Long id) {

//         Course course = courseRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("Course not found"));

//         course.setEnrolledCount(course.getEnrolledCount() + 1);

//         courseRepository.save(course);
//     }
// }



//for editng purpose 
// package com.skillforge.service;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.Module;
// import com.skillforge.entity.Lesson;
// import com.skillforge.entity.CourseMaterial;
// import com.skillforge.repository.CourseRepository;
// import com.skillforge.repository.CourseMaterialRepository;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import java.util.List;

// @Service
// public class CourseService {

//     @Autowired
//     private CourseRepository courseRepository;

//     @Autowired
//     private CourseMaterialRepository materialRepository;

//     // ✅ SAVE COURSE + MATERIALS
//     public Course saveCourse(Course course, List<CourseMaterial> materials) {

//         // 🔥 IMPORTANT: set relationships
//         if (course.getModules() != null) {
//             for (Module module : course.getModules()) {

//                 module.setCourse(course);

//                 if (module.getLessons() != null) {
//                     for (Lesson lesson : module.getLessons()) {
//                         lesson.setModule(module);
//                     }
//                 }
//             }
//         }

//         // ✅ Save course (cascade should save modules + lessons)
//         Course savedCourse = courseRepository.save(course);

//         // ✅ Save materials separately
//         if (materials != null) {
//             for (CourseMaterial material : materials) {
//                 material.setCourse(savedCourse);
//                 materialRepository.save(material);
//             }
//         }

//         return savedCourse;
//     }

//     // ✅ GET ALL
//     public List<Course> getAllCourses() {
//         return courseRepository.findAll();
//     }

//     // ✅ GET BY ID
//     public Course getCourseById(Long id) {
//         return courseRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("Course not found"));
//     }

//     // ✅ UPDATE
//     public Course updateCourse(Long id, Course updatedCourse) {

//         Course course = getCourseById(id);

//         course.setTitle(updatedCourse.getTitle());
//         course.setDescription(updatedCourse.getDescription());
//         course.setCategory(updatedCourse.getCategory());
//         course.setStatus(updatedCourse.getStatus());
//         course.setLevel(updatedCourse.getLevel());
//         course.setIcon(updatedCourse.getIcon());

//         // 🔥 CLEAR OLD MODULES (requires orphanRemoval = true)
//         course.getModules().clear();

//         if (updatedCourse.getModules() != null) {
//             for (Module module : updatedCourse.getModules()) {

//                 module.setCourse(course);

//                 if (module.getLessons() != null) {
//                     for (Lesson lesson : module.getLessons()) {
//                         lesson.setModule(module);
//                     }
//                 }

//                 course.getModules().add(module);
//             }
//         }

//         return courseRepository.save(course);
//     }

//     // ✅ DELETE
//     public void deleteCourse(Long id) {
//         courseRepository.deleteById(id);
//     }

//     // ✅ ENROLL COUNT
//     public void incrementEnrollment(Long id) {

//         Course course = getCourseById(id);

//         course.setEnrolledCount(course.getEnrolledCount() + 1);

//         courseRepository.save(course);
//     }
// }








package com.skillforge.service;

import com.skillforge.entity.Course;
import com.skillforge.entity.Lesson;
import com.skillforge.entity.CourseMaterial;

import com.skillforge.repository.CourseRepository;
import com.skillforge.repository.CourseMaterialRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private CourseMaterialRepository materialRepository;

    private static final String UPLOAD_DIR =
            "C:/Users/malle/OneDrive/Desktop/skillforge/backend/uploads/materials/";

    // ================= CREATE =================
    public Course saveCourse(Course course, List<CourseMaterial> materials) {

        if (course.getModules() != null) {
            for (com.skillforge.entity.Module module : course.getModules()) {

                module.setCourse(course);

                if (module.getLessons() != null) {
                    for (Lesson lesson : module.getLessons()) {
                        lesson.setModule(module);
                    }
                }
            }
        }

        Course savedCourse = courseRepository.save(course);

        if (materials != null) {
            for (CourseMaterial material : materials) {
                material.setCourse(savedCourse);
                materialRepository.save(material);
            }
        }

        return savedCourse;
    }

    // ================= GET =================
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(Long id) {
        return courseRepository.findById(id).orElse(null);
    }

    // ================= UPDATE =================
    public Course updateCourseWithFiles(Long id, Course newCourse, MultipartFile[] files) {

        Course existing = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        // ✅ BASIC FIELDS
        existing.setTitle(newCourse.getTitle());
        existing.setDescription(newCourse.getDescription());
        existing.setCategory(newCourse.getCategory());
        existing.setLevel(newCourse.getLevel());
        existing.setStatus(newCourse.getStatus());
        existing.setIcon(newCourse.getIcon());

        // 🔥 CLEAR OLD MODULES
        existing.getModules().clear();

        int fileIndex = 0;

        for (com.skillforge.entity.Module m : newCourse.getModules()) {

            com.skillforge.entity.Module newModule = new com.skillforge.entity.Module();
            newModule.setTitle(m.getTitle());
            newModule.setCourse(existing);

            List<Lesson> lessons = new ArrayList<>();

            for (Lesson l : m.getLessons()) {

                Lesson newLesson = new Lesson();
                newLesson.setTitle(l.getTitle());
                newLesson.setType(l.getType());
                newLesson.setModule(newModule);

                // ✅ FILE HANDLING
                if (files != null && fileIndex < files.length) {

                    MultipartFile file = files[fileIndex++];

                    if (!file.isEmpty()) {
                        try {

                            String cleanName = file.getOriginalFilename()
                                    .replaceAll("[^a-zA-Z0-9\\.\\-]", "_");

                            String fileName = System.currentTimeMillis() + "_" + cleanName;

                            File folder = new File(UPLOAD_DIR);
                            if (!folder.exists()) folder.mkdirs();

                            File dest = new File(UPLOAD_DIR, fileName);

                            System.out.println("Saving to: " + dest.getAbsolutePath());

                            file.transferTo(dest);

                            newLesson.setFileName(fileName);

                        } catch (Exception e) {
                            e.printStackTrace();
                        }
                    }
                } else {
                    // KEEP OLD FILE
                    newLesson.setFileName(l.getFileName());
                }

                lessons.add(newLesson);
            }

            newModule.setLessons(lessons);
            existing.getModules().add(newModule);
        }

        return courseRepository.save(existing);
    }

    // ================= DELETE =================
    public void deleteCourse(Long id) {
        courseRepository.deleteById(id);
    }

    // ================= ENROLL =================
    public void incrementEnrollment(Long id) {

        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        course.setEnrolledCount(course.getEnrolledCount() + 1);

        courseRepository.save(course);
    }
}