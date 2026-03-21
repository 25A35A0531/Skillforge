// package com.skillforge.entity;

// import com.fasterxml.jackson.annotation.JsonBackReference;
// import jakarta.persistence.*;

// @Entity
// @Table(name = "lessons")
// public class Lesson {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     private String title;
//     private String type;
//     private String fileName;

//     @ManyToOne
//     @JoinColumn(name = "module_id")
//     @JsonBackReference
//     private Module module;

//     public Lesson() {}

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

//     public String getType() {
//         return type;
//     }

//     public void setType(String type) {
//         this.type = type;
//     }

//     public String getFileName() {
//         return fileName;
//     }

//     public void setFileName(String fileName) {
//         this.fileName = fileName;
//     }

//     public Module getModule() {
//         return module;
//     }

//     public void setModule(Module module) {
//         this.module = module;
//     }
// }

package com.skillforge.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

@Entity
@Table(name = "lessons")
public class Lesson {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String type;
    private String fileName;
    

    // Many Lessons belong to one Module
    @ManyToOne
    @JoinColumn(name = "module_id")
    @JsonBackReference  // Prevents infinite recursion with Module → Lesson
    private Module module;

    // Constructors
    public Lesson() {}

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

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public Module getModule() {
        return module;
    }

    public void setModule(Module module) {
        this.module = module;
    }
}