package com.skillforge.entity;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "courses")
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String icon;
    private String title;

    @Column(length = 2000)
    private String description;

    private String category;
    private String level;
    private String status;
    

    // ✅ ENROLLMENT FIELD
    private int enrolledCount = 0;

    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "course", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    private List<Module> modules;

    @OneToMany(mappedBy = "course", cascade = CascadeType.ALL, orphanRemoval = true)
private List<CourseMaterial> materials;

    public Course() {}

    // ✅ Getters
    public Long getId() { return id; }
    public String getIcon() { return icon; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getCategory() { return category; }
    public String getLevel() { return level; }
    public String getStatus() { return status; }
    public int getEnrolledCount() { return enrolledCount; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public List<Module> getModules() { return modules; }

    // ✅ Setters
    public void setId(Long id) { this.id = id; }
    public void setIcon(String icon) { this.icon = icon; }
    public void setTitle(String title) { this.title = title; }
    public void setDescription(String description) { this.description = description; }
    public void setCategory(String category) { this.category = category; }
    public void setLevel(String level) { this.level = level; }
    public void setStatus(String status) { this.status = status; }
    public void setEnrolledCount(int enrolledCount) { this.enrolledCount = enrolledCount; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public void setModules(List<Module> modules) { this.modules = modules; }
}