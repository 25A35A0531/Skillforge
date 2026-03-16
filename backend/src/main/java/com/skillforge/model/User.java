// package com.skillforge.model;

// import jakarta.persistence.*;

// @Entity
// @Table(name = "users") // database table name
// public class User {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id; // primary key

//     private String username;

//     @Column(unique = true)
//     private String email; // unique email

//     private String password;

//     private String role; // STUDENT, TRAINER, ADMIN

//     // Getters and Setters
//     public Long getId() { return id; }
//     public void setId(Long id) { this.id = id; }

//     public String getUsername() { return username; }
//     public void setUsername(String username) { this.username = username; }

//     public String getEmail() { return email; }
//     public void setEmail(String email) { this.email = email; }

//     public String getPassword() { return password; }
//     public void setPassword(String password) { this.password = password; }

//     public String getRole() { return role; }
//     public void setRole(String role) { this.role = role; }
// }


//2


// package com.skillforge.model;

// import jakarta.persistence.*;
// import java.util.ArrayList;
// import java.util.List;

// @Entity
// @Table(name = "users")
// public class User {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     private String username;

//     @Column(unique = true)
//     private String email;

//     private String password;

//     private String role; // STUDENT, TRAINER, ADMIN

//     private String bio;

//     @Lob
//     @Column(columnDefinition = "LONGTEXT")
//     private String photo;

//     @ElementCollection
//     @CollectionTable(name = "user_achievements", joinColumns = @JoinColumn(name = "user_id"))
//     @Column(name = "achievement")
//     private List<String> achievements = new ArrayList<>();

//     @ElementCollection
//     @CollectionTable(name = "user_certificates", joinColumns = @JoinColumn(name = "user_id"))
//     @Column(name = "certificate")
//     private List<String> certificates = new ArrayList<>();


//     // Getters and Setters

//     public Long getId() {
//         return id;
//     }

//     public void setId(Long id) {
//         this.id = id;
//     }

//     public String getUsername() {
//         return username;
//     }

//     public void setUsername(String username) {
//         this.username = username;
//     }

//     public String getEmail() {
//         return email;
//     }

//     public void setEmail(String email) {
//         this.email = email;
//     }

//     public String getPassword() {
//         return password;
//     }

//     public void setPassword(String password) {
//         this.password = password;
//     }

//     public String getRole() {
//         return role;
//     }

//     public void setRole(String role) {
//         this.role = role;
//     }

//     public String getBio() {
//         return bio;
//     }

//     public void setBio(String bio) {
//         this.bio = bio;
//     }

//     public String getPhoto() {
//         return photo;
//     }

//     public void setPhoto(String photo) {
//         this.photo = photo;
//     }

//     public List<String> getAchievements() {
//         return achievements;
//     }

//     public void setAchievements(List<String> achievements) {
//         this.achievements = achievements;
//     }

//     public List<String> getCertificates() {
//         return certificates;
//     }

//     public void setCertificates(List<String> certificates) {
//         this.certificates = certificates;
//     }
// }



package com.skillforge.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;

    @Column(unique = true)
    private String email;

    private String password;

    private String role; // STUDENT, TRAINER, ADMIN

    @Column(columnDefinition = "TEXT")
    private String bio;

    // Profile photo (Base64)
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String photo;


    // ================= ACHIEVEMENTS =================
    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(
        name = "user_achievements",
        joinColumns = @JoinColumn(name = "user_id")
    )
    @Column(name = "achievement", columnDefinition = "LONGTEXT")
    private List<String> achievements = new ArrayList<>();


    // ================= CERTIFICATES =================
    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(
        name = "user_certificates",
        joinColumns = @JoinColumn(name = "user_id")
    )
    @Column(name = "certificate", columnDefinition = "LONGTEXT")
    private List<String> certificates = new ArrayList<>();


    // ================= GETTERS & SETTERS =================

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public String getPhoto() {
        return photo;
    }

    public void setPhoto(String photo) {
        this.photo = photo;
    }

    public List<String> getAchievements() {
        return achievements;
    }

    public void setAchievements(List<String> achievements) {
        this.achievements = achievements;
    }

    public List<String> getCertificates() {
        return certificates;
    }

    public void setCertificates(List<String> certificates) {
        this.certificates = certificates;
    }
}