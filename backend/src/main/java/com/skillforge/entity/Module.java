// package com.skillforge.entity;

// import com.fasterxml.jackson.annotation.JsonBackReference;
// import com.fasterxml.jackson.annotation.JsonManagedReference;
// import jakarta.persistence.*;
// import java.util.List;

// @Entity
// @Table(name = "modules")
// public class Module {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     private String title;

//     @ManyToOne
//     @JoinColumn(name = "course_id")
//     @JsonBackReference
//     private Course course;

//     @OneToMany(mappedBy = "module", cascade = CascadeType.ALL)
//     @JsonManagedReference
//     private List<Lesson> lessons;



//     public Module() {}

//     public Long getId() {
//         return id;
//     }

//     public String getTitle() {
//         return title;
//     }

//     public void setId(Long id) {
//         this.id = id;
//     }

//     public void setTitle(String title) {
//         this.title = title;
//     }

//     public Course getCourse() {
//         return course;
//     }

//     public void setCourse(Course course) {
//         this.course = course;
//     }

//     public List<Lesson> getLessons() {
//         return lessons;
//     }

//     public void setLessons(List<Lesson> lessons) {
//         this.lessons = lessons;
//     }
// }



package com.skillforge.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "modules")
public class Module {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    // Many Modules belong to one Course
    @ManyToOne
    @JoinColumn(name = "course_id")
    @JsonBackReference  // Prevents infinite JSON recursion
    private Course course;

    // One Module has many Lessons
    @OneToMany(mappedBy = "module", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference  // Forward side of the JSON
    private List<Lesson> lessons;

    // Constructors
    public Module() {}

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public Course getCourse() {
        return course;
    }

    public void setCourse(Course course) {
        this.course = course;
    }

    public List<Lesson> getLessons() {
        return lessons;
    }

    public void setLessons(List<Lesson> lessons) {
        this.lessons = lessons;
    }
}