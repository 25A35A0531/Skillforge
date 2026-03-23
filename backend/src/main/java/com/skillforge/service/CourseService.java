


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






//working upto trainer 


// package com.skillforge.service;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.Lesson;
// import com.skillforge.entity.CourseMaterial;

// import com.skillforge.repository.CourseRepository;
// import com.skillforge.repository.CourseMaterialRepository;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;
// import org.springframework.web.multipart.MultipartFile;

// import java.io.File;
// import java.util.ArrayList;
// import java.util.List;

// @Service
// public class CourseService {

//     @Autowired
//     private CourseRepository courseRepository;

//     @Autowired
//     private CourseMaterialRepository materialRepository;

//     private static final String UPLOAD_DIR =
//             "C:/Users/malle/OneDrive/Desktop/skillforge/backend/uploads/materials/";

//     // ================= CREATE =================
//     public Course saveCourse(Course course, List<CourseMaterial> materials) {

//         if (course.getModules() != null) {
//             for (com.skillforge.entity.Module module : course.getModules()) {

//                 module.setCourse(course);

//                 if (module.getLessons() != null) {
//                     for (Lesson lesson : module.getLessons()) {
//                         lesson.setModule(module);
//                     }
//                 }
//             }
//         }

//         Course savedCourse = courseRepository.save(course);

//         if (materials != null) {
//             for (CourseMaterial material : materials) {
//                 material.setCourse(savedCourse);
//                 materialRepository.save(material);
//             }
//         }

//         return savedCourse;
//     }

//     // ================= GET =================
//     public List<Course> getAllCourses() {
//         return courseRepository.findAll();
//     }

//     public Course getCourseById(Long id) {
//         return courseRepository.findById(id).orElse(null);
//     }

//     // ================= UPDATE =================
//     public Course updateCourseWithFiles(Long id, Course newCourse, MultipartFile[] files) {

//         Course existing = courseRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("Course not found"));

//         // ✅ BASIC FIELDS
//         existing.setTitle(newCourse.getTitle());
//         existing.setDescription(newCourse.getDescription());
//         existing.setCategory(newCourse.getCategory());
//         existing.setLevel(newCourse.getLevel());
//         existing.setStatus(newCourse.getStatus());
//         existing.setIcon(newCourse.getIcon());

//         // 🔥 CLEAR OLD MODULES
//         existing.getModules().clear();

//         int fileIndex = 0;

//         for (com.skillforge.entity.Module m : newCourse.getModules()) {

//             com.skillforge.entity.Module newModule = new com.skillforge.entity.Module();
//             newModule.setTitle(m.getTitle());
//             newModule.setCourse(existing);

//             List<Lesson> lessons = new ArrayList<>();

//             for (Lesson l : m.getLessons()) {

//                 Lesson newLesson = new Lesson();
//                 newLesson.setTitle(l.getTitle());
//                 newLesson.setType(l.getType());
//                 newLesson.setModule(newModule);

//                 // ✅ FILE HANDLING
//                 if (files != null && fileIndex < files.length) {

//                     MultipartFile file = files[fileIndex++];

//                     if (!file.isEmpty()) {
//                         try {

//                             String cleanName = file.getOriginalFilename()
//                                     .replaceAll("[^a-zA-Z0-9\\.\\-]", "_");

//                             String fileName = System.currentTimeMillis() + "_" + cleanName;

//                             File folder = new File(UPLOAD_DIR);
//                             if (!folder.exists()) folder.mkdirs();

//                             File dest = new File(UPLOAD_DIR, fileName);

//                             System.out.println("Saving to: " + dest.getAbsolutePath());

//                             file.transferTo(dest);

//                             newLesson.setFileName(fileName);

//                         } catch (Exception e) {
//                             e.printStackTrace();
//                         }
//                     }
//                 } else {
//                     // KEEP OLD FILE
//                     newLesson.setFileName(l.getFileName());
//                 }

//                 lessons.add(newLesson);
//             }

//             newModule.setLessons(lessons);
//             existing.getModules().add(newModule);
//         }

//         return courseRepository.save(existing);
//     }

//     // ================= DELETE =================
//     public void deleteCourse(Long id) {
//         courseRepository.deleteById(id);
//     }

//     // ================= ENROLL =================
//     public void incrementEnrollment(Long id) {

//         Course course = courseRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("Course not found"));

//         course.setEnrolledCount(course.getEnrolledCount() + 1);

//         courseRepository.save(course);
//     }
// }

//now we re working on the enrollment 


// package com.skillforge.service;

// import com.skillforge.entity.Course;
// import com.skillforge.entity.Lesson;
// import com.skillforge.entity.CourseMaterial;
// import com.skillforge.entity.Enrollment;
// import com.skillforge.model.User;
// import com.skillforge.repository.CourseRepository;
// import com.skillforge.repository.EnrollmentRepository;
// import com.skillforge.repository.UserRepository;
// import com.skillforge.repository.CourseMaterialRepository;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;
// import org.springframework.web.multipart.MultipartFile;
// import org.springframework.transaction.annotation.Transactional;

// import java.io.File;
// import java.util.ArrayList;
// import java.util.List;

// @Service
// public class CourseService {

//     @Autowired
//     private CourseRepository courseRepository;

//     @Autowired
//     private CourseMaterialRepository materialRepository;

//     @Autowired
//     private EnrollmentRepository enrollmentRepository;

//     @Autowired
//     private UserRepository userRepository;

//     private static final String UPLOAD_DIR =
//             "C:/Users/malle/OneDrive/Desktop/skillforge/backend/uploads/materials/";

//     // ================= CREATE =================
//     public Course saveCourse(Course course, List<CourseMaterial> materials) {

//         if (course.getModules() != null) {
//             for (com.skillforge.entity.Module module : course.getModules()) {

//                 module.setCourse(course);

//                 if (module.getLessons() != null) {
//                     for (Lesson lesson : module.getLessons()) {
//                         lesson.setModule(module);
//                     }
//                 }
//             }
//         }

//         Course savedCourse = courseRepository.save(course);

//         if (materials != null) {
//             for (CourseMaterial material : materials) {
//                 material.setCourse(savedCourse);
//                 materialRepository.save(material);
//             }
//         }

//         return savedCourse;
//     }

//     // ================= GET =================
//     public List<Course> getAllCourses() {
//         return courseRepository.findAll();
//     }

//     public Course getCourseById(Long id) {
//         return courseRepository.findById(id).orElse(null);
//     }

//     // ================= UPDATE =================
//     public Course updateCourseWithFiles(Long id, Course newCourse, MultipartFile[] files) {

//         Course existing = courseRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("Course not found"));

//         existing.setTitle(newCourse.getTitle());
//         existing.setDescription(newCourse.getDescription());
//         existing.setCategory(newCourse.getCategory());
//         existing.setLevel(newCourse.getLevel());
//         existing.setStatus(newCourse.getStatus());
//         existing.setIcon(newCourse.getIcon());

//         existing.getModules().clear();

//         int fileIndex = 0;

//         for (com.skillforge.entity.Module m : newCourse.getModules()) {

//             com.skillforge.entity.Module newModule = new com.skillforge.entity.Module();
//             newModule.setTitle(m.getTitle());
//             newModule.setCourse(existing);

//             List<Lesson> lessons = new ArrayList<>();

//             for (Lesson l : m.getLessons()) {

//                 Lesson newLesson = new Lesson();
//                 newLesson.setTitle(l.getTitle());
//                 newLesson.setType(l.getType());
//                 newLesson.setModule(newModule);

//                 if (files != null && fileIndex < files.length) {

//                     MultipartFile file = files[fileIndex++];

//                     if (!file.isEmpty()) {
//                         try {
//                             String cleanName = file.getOriginalFilename()
//                                     .replaceAll("[^a-zA-Z0-9\\.\\-]", "_");

//                             String fileName = System.currentTimeMillis() + "_" + cleanName;

//                             File folder = new File(UPLOAD_DIR);
//                             if (!folder.exists()) folder.mkdirs();

//                             File dest = new File(UPLOAD_DIR, fileName);
//                             file.transferTo(dest);

//                             newLesson.setFileName(fileName);

//                         } catch (Exception e) {
//                             e.printStackTrace();
//                         }
//                     }
//                 } else {
//                     newLesson.setFileName(l.getFileName());
//                 }

//                 lessons.add(newLesson);
//             }

//             newModule.setLessons(lessons);
//             existing.getModules().add(newModule);
//         }

//         return courseRepository.save(existing);
//     }

//     // ================= DELETE =================
//     public void deleteCourse(Long id) {
//         courseRepository.deleteById(id);
//     }

//     // ================= ENROLL =================
//     @Transactional
//     public String enrollStudent(Long courseId, Long userId) {

//         System.out.println("👉 Enroll API called");
//         System.out.println("Course ID: " + courseId);
//         System.out.println("User ID: " + userId);

//         Course course = courseRepository.findById(courseId)
//                 .orElseThrow(() -> new RuntimeException("Course not found"));

//         User user = userRepository.findById(userId)
//                 .orElseThrow(() -> new RuntimeException("User not found"));

//         System.out.println("✅ Course found: " + course.getTitle());
//         System.out.println("✅ User found: " + user.getUsername());

//         boolean alreadyEnrolled = enrollmentRepository
//                 .findByCourse_IdAndStudent_Id(courseId, userId)
//                 .isPresent();

//         if (alreadyEnrolled) {
//             System.out.println("⚠️ Already enrolled");
//             return "Already Enrolled";
//         }

//         Enrollment enrollment = new Enrollment(course, user);

//         System.out.println("🔥 Saving enrollment...");
//         enrollmentRepository.save(enrollment);

//         System.out.println("✅ Enrollment saved!");

//         course.setEnrolledCount(course.getEnrolledCount() + 1);
//         courseRepository.save(course);

//         return "Enrollment Successful";
//     }
//     // ================= GET STUDENTS =================
// public List<User> getStudentsByCourse(Long courseId) {

//     List<Enrollment> enrollments = enrollmentRepository.findByCourse_Id(courseId);

//     List<User> students = new ArrayList<>();

//     for (Enrollment e : enrollments) {
//         students.add(e.getStudent());
//     }

//     return students;
// }
// }



package com.skillforge.service;

import com.skillforge.entity.Course;
import com.skillforge.entity.Lesson;
import com.skillforge.entity.CourseMaterial;
import com.skillforge.entity.Enrollment;
import com.skillforge.model.User;
import com.skillforge.dto.EnrollmentDTO;   // ✅ ADD THIS
import com.skillforge.repository.CourseRepository;
import com.skillforge.repository.EnrollmentRepository;
import com.skillforge.repository.UserRepository;
import com.skillforge.repository.CourseMaterialRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.transaction.annotation.Transactional;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private CourseMaterialRepository materialRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private UserRepository userRepository;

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

        existing.setTitle(newCourse.getTitle());
        existing.setDescription(newCourse.getDescription());
        existing.setCategory(newCourse.getCategory());
        existing.setLevel(newCourse.getLevel());
        existing.setStatus(newCourse.getStatus());
        existing.setIcon(newCourse.getIcon());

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
                            file.transferTo(dest);

                            newLesson.setFileName(fileName);

                        } catch (Exception e) {
                            e.printStackTrace();
                        }
                    }
                } else {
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
    @Transactional
    public String enrollStudent(Long courseId, Long userId) {

        System.out.println("👉 Enroll API called");
        System.out.println("Course ID: " + courseId);
        System.out.println("User ID: " + userId);

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        System.out.println("✅ Course found: " + course.getTitle());
        System.out.println("✅ User found: " + user.getUsername());

        boolean alreadyEnrolled = enrollmentRepository
                .findByCourse_IdAndStudent_Id(courseId, userId)
                .isPresent();

        if (alreadyEnrolled) {
            System.out.println("⚠️ Already enrolled");
            return "Already Enrolled";
        }

        Enrollment enrollment = new Enrollment(course, user);

        System.out.println("🔥 Saving enrollment...");
        enrollmentRepository.save(enrollment);

        System.out.println("✅ Enrollment saved!");

        course.setEnrolledCount(course.getEnrolledCount() + 1);
        courseRepository.save(course);

        return "Enrollment Successful";
    }

    // ================= GET STUDENTS WITH COURSE =================
    public List<EnrollmentDTO> getStudentsByCourse(Long courseId) {

        List<Enrollment> enrollments = enrollmentRepository.findByCourse_Id(courseId);

        List<EnrollmentDTO> list = new ArrayList<>();

        for (Enrollment e : enrollments) {
            list.add(new EnrollmentDTO(
                    e.getStudent().getId(),
                    e.getStudent().getUsername(),
                    e.getStudent().getEmail(),
                    e.getCourse().getTitle()   // ✅ COURSE NAME INCLUDED
            ));
        }

        return list;
    }
}