// package com.skillforge.controller;

// import com.skillforge.model.User;
// import com.skillforge.repository.UserRepository;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.*;

// import java.util.Optional;

// @RestController
// @RequestMapping("/api/users")
// @CrossOrigin(origins = "*")
// public class UserController {

//     @Autowired
//     private UserRepository userRepository;


//     // ================= GET USER =================
//     @GetMapping("/{id}")
//     public User getUser(@PathVariable Long id) {

//         Optional<User> optionalUser = userRepository.findById(id);

//         if(optionalUser.isPresent()) {
//             return optionalUser.get();
//         }

//         return null;
//     }


//     // ================= UPDATE USER =================
//     @PutMapping("/{id}")
//     public User updateUser(@PathVariable Long id, @RequestBody User updatedUser) {

//         Optional<User> optionalUser = userRepository.findById(id);

//         if(optionalUser.isPresent()) {

//             User user = optionalUser.get();

//             // keep existing name if empty
//             if(updatedUser.getUsername() != null) {
//                 user.setUsername(updatedUser.getUsername());
//             }

//             if(updatedUser.getBio() != null) {
//                 user.setBio(updatedUser.getBio());
//             }

//             if(updatedUser.getPhoto() != null) {
//                 user.setPhoto(updatedUser.getPhoto());
//             }

//             if(updatedUser.getAchievements() != null) {
//                 user.setAchievements(updatedUser.getAchievements());
//             }

//             if(updatedUser.getCertificates() != null) {
//                 user.setCertificates(updatedUser.getCertificates());
//             }

//             return userRepository.save(user);
//         }

//         return null;
//     }


//     // ================= DELETE USER =================
//     @DeleteMapping("/{id}")
//     public String deleteUser(@PathVariable Long id) {

//         userRepository.deleteById(id);

//         return "User deleted successfully";
//     }

// }

package com.skillforge.controller;

import com.skillforge.model.User;
import com.skillforge.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userRepository;


    // ================= GET USER =================
    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) {
        return userRepository.findById(id).orElse(null);
    }


    // ================= UPDATE USER =================
    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User updatedUser) {

        Optional<User> optionalUser = userRepository.findById(id);

        if (optionalUser.isEmpty()) {
            return null;
        }

        User user = optionalUser.get();

        if (updatedUser.getUsername() != null)
            user.setUsername(updatedUser.getUsername());

        if (updatedUser.getBio() != null)
            user.setBio(updatedUser.getBio());

        if (updatedUser.getPhoto() != null)
            user.setPhoto(updatedUser.getPhoto());

        if (updatedUser.getAchievements() != null)
            user.setAchievements(updatedUser.getAchievements());

        if (updatedUser.getCertificates() != null)
            user.setCertificates(updatedUser.getCertificates());

        return userRepository.save(user);
    }


    // ================= DELETE USER =================
    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {

        userRepository.deleteById(id);

        return "User deleted successfully";
    }
}