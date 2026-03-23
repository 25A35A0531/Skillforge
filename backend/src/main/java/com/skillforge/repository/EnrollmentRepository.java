package com.skillforge.repository;

import com.skillforge.entity.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.List;   // ✅ ADD THIS

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

    // ✅ Check if student already enrolled in course
    Optional<Enrollment> findByCourse_IdAndStudent_Id(Long courseId, Long studentId);

    // ✅ Get all students for a course
    List<Enrollment> findByCourse_Id(Long courseId);
}