package com.skillforge.dto;

public class EnrollmentDTO {

    private Long studentId;
    private String username;
    private String email;
    private String courseName;

    public EnrollmentDTO(Long studentId, String username, String email, String courseName) {
        this.studentId = studentId;
        this.username = username;
        this.email = email;
        this.courseName = courseName;
    }

    public Long getStudentId() {
        return studentId;
    }

    public String getUsername() {
        return username;
    }

    public String getEmail() {
        return email;
    }

    public String getCourseName() {
        return courseName;
    }
}