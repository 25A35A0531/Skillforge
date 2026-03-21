// // src/main/java/com/skillforge/entity/CourseMaterial.java
// package com.skillforge.entity;

// import jakarta.persistence.*;
// import java.time.LocalDateTime;

// @Entity
// @Table(name = "course_material")
// public class CourseMaterial {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     private String fileName;   // original file name
//     private String fileUrl;    // stored path or URL

//     private LocalDateTime uploadedAt;

//     @ManyToOne
//     @JoinColumn(name = "course_id")
//     private Course course;

//     // Getters and Setters
//     public Long getId() { return id; }
//     public void setId(Long id) { this.id = id; }

//     public String getFileName() { return fileName; }
//     public void setFileName(String fileName) { this.fileName = fileName; }

//     public String getFileUrl() { return fileUrl; }
//     public void setFileUrl(String fileUrl) { this.fileUrl = fileUrl; }

//     public LocalDateTime getUploadedAt() { return uploadedAt; }
//     public void setUploadedAt(LocalDateTime uploadedAt) { this.uploadedAt = uploadedAt; }

//     public Course getCourse() { return course; }
//     public void setCourse(Course course) { this.course = course; }
// }



// src/main/java/com/skillforge/entity/CourseMaterial.java
package com.skillforge.entity;
import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import java.time.LocalDateTime;



@Entity
@Table(name = "course_material")
public class CourseMaterial {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fileName;   // stored file name

    @Column(nullable = false)
    private String fileUrl;    // path to access file

    private LocalDateTime uploadedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    @JsonBackReference
    private Course course;



    // Constructor
    public CourseMaterial() {
        this.uploadedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { 
        return id; 
    }

    public void setId(Long id) { 
        this.id = id; 
    }

    public String getFileName() { 
        return fileName; 
    }

    public void setFileName(String fileName) { 
        this.fileName = fileName; 
    }

    public String getFileUrl() { 
        return fileUrl; 
    }

    public void setFileUrl(String fileUrl) { 
        this.fileUrl = fileUrl; 
    }

    public LocalDateTime getUploadedAt() { 
        return uploadedAt; 
    }

    public void setUploadedAt(LocalDateTime uploadedAt) { 
        this.uploadedAt = uploadedAt; 
    }

    public Course getCourse() { 
        return course; 
    }

    public void setCourse(Course course) { 
        this.course = course; 
    }
}