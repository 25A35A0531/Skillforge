package com.skillforge.entity;

import com.skillforge.model.User;
import jakarta.persistence.*;

@Entity
public class Enrollment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ✅ Link to Course
    @ManyToOne
    @JoinColumn(name = "course_id")
    private Course course;

    // ✅ Link to User (Student)
    @ManyToOne
    @JoinColumn(name = "student_id")
    private User student;

    public Enrollment() {}

    public Enrollment(Course course, User student) {
        this.course = course;
        this.student = student;
    }

    // Getters & Setters

    public Long getId() {
        return id;
    }

    public Course getCourse() {
        return course;
    }

    public void setCourse(Course course) {
        this.course = course;
    }

    public User getStudent() {
        return student;
    }

    public void setStudent(User student) {
        this.student = student;
    }
}