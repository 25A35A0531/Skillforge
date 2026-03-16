// package com.skillforge.entity;

// import jakarta.persistence.*;
// import java.util.List;


// @Entity
// @Table(name="quizzes")
// public class Quiz {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     private String difficulty;

//     @ManyToOne
//     @JoinColumn(name="course_id")
//     private Course course;

//     @OneToMany(mappedBy="quiz", cascade=CascadeType.ALL, orphanRemoval=true)
//     private List<Question> questions;

//     public Quiz(){}

//     public Long getId() { return id; }

//     public String getDifficulty() { return difficulty; }

//     public void setDifficulty(String difficulty) {
//         this.difficulty = difficulty;
//     }

//     public Course getCourse() { return course; }

//     public void setCourse(Course course) {
//         this.course = course;
//     }

//     public List<Question> getQuestions() { return questions; }

//     public void setQuestions(List<Question> questions) {
//         this.questions = questions;
//     }
// }



package com.skillforge.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "quizzes")
public class Quiz {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String difficulty;

    // Many Quizzes belong to one Course
    @ManyToOne
    @JoinColumn(name = "course_id")
    @JsonBackReference  // Prevents infinite JSON recursion when fetching Course -> Quizzes
    private Course course;

    // One Quiz has many Questions
    @OneToMany(mappedBy = "quiz", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference  // Forward side of JSON serialization
    private List<Question> questions;

    // Constructors
    public Quiz() {}

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }

    public Course getCourse() {
        return course;
    }

    public void setCourse(Course course) {
        this.course = course;
    }

    public List<Question> getQuestions() {
        return questions;
    }

    public void setQuestions(List<Question> questions) {
        this.questions = questions;
    }
}