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


package com.skillforge.service;

import com.skillforge.entity.Course;
import com.skillforge.entity.Module;
import com.skillforge.entity.Lesson;
import com.skillforge.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    public Course saveCourse(Course course) {

        // Set relationships for modules and lessons
        if (course.getModules() != null) {
            for (Module module : course.getModules()) {
                module.setCourse(course);

                if (module.getLessons() != null) {
                    for (Lesson lesson : module.getLessons()) {
                        lesson.setModule(module);
                    }
                }
            }
        }

        return courseRepository.save(course);
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));
    }

    public Course updateCourse(Long id, Course updated) {
        Course course = getCourseById(id);

        course.setIcon(updated.getIcon());
        course.setTitle(updated.getTitle());
        course.setDescription(updated.getDescription());
        course.setCategory(updated.getCategory());
        course.setLevel(updated.getLevel());
        course.setPrice(updated.getPrice());
        course.setStatus(updated.getStatus());
        course.setCreatedAt(updated.getCreatedAt());

        // Clear old modules & lessons
        course.getModules().clear();

        // Add new modules & lessons
        if (updated.getModules() != null) {
            for (Module module : updated.getModules()) {
                module.setCourse(course);

                if (module.getLessons() != null) {
                    for (Lesson lesson : module.getLessons()) {
                        lesson.setModule(module);
                    }
                }

                course.getModules().add(module);
            }
        }

        return courseRepository.save(course);
    }

    public void deleteCourse(Long id) {
        courseRepository.deleteById(id);
    }
}