


// package com.skillforge.controller;

// import com.skillforge.model.User;
// import com.skillforge.repository.UserRepository;
// import com.skillforge.service.EmailService;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// import java.util.Map;
// import java.util.Optional;
// import java.util.HashMap;
// import java.util.Random;

// @RestController
// @RequestMapping("/api/auth")
// @CrossOrigin(origins = "http://localhost:3000")
// public class AuthController {

//     @Autowired
//     private UserRepository userRepository;

//     @Autowired
//     private EmailService emailService;

//     // Temporary OTP storage
//     private Map<String, String> otpStorage = new HashMap<>();


//     // ================= SIGNUP =================
//     @PostMapping("/signup")
//     public ResponseEntity<?> signup(@RequestBody User user) {

//         if (userRepository.findByEmail(user.getEmail()).isPresent()) {
//             return ResponseEntity.status(400)
//                     .body(Map.of("message", "User already exists"));
//         }

//         userRepository.save(user);

//         return ResponseEntity.ok(Map.of("message", "Signup successful"));
//     }


//     // ================= LOGIN =================
//     @PostMapping("/login")
//     public ResponseEntity<?> login(@RequestBody User user) {

//         Optional<User> existingUser = userRepository.findByEmail(user.getEmail());

//         if (existingUser.isEmpty()) {
//             return ResponseEntity.status(401)
//                     .body(Map.of("message", "User not found"));
//         }

//         User dbUser = existingUser.get();

//         if (!dbUser.getPassword().equals(user.getPassword())) {
//             return ResponseEntity.status(401)
//                     .body(Map.of("message", "Invalid password"));
//         }

//         System.out.println("Login success for: " + dbUser.getEmail());

//         return ResponseEntity.ok(Map.of("message", "Login successful"));
//     }


//     // ================= SEND OTP =================
//     @PostMapping("/send-otp")
//     public ResponseEntity<?> sendOtp(@RequestBody Map<String, String> request) {

//         String email = request.get("email");
//         String type = request.get("type");

//         Optional<User> user = userRepository.findByEmail(email);

//         if (user.isEmpty()) {
//             return ResponseEntity.status(404)
//                     .body(Map.of("message", "User not found"));
//         }

//         // Generate 6-digit OTP
//         String otp = String.valueOf(100000 + new Random().nextInt(900000));

//         otpStorage.put(email, otp);

//         System.out.println("Generated OTP for " + email + " : " + otp);

//         String subject;
//         String message;

//         if ("login".equalsIgnoreCase(type)) {
//             subject = "Login OTP - SkillForge";
//             message = "Your OTP for Login is: " + otp;
//         } 
//         else {
//             subject = "Reset Password OTP - SkillForge";
//             message = "Your OTP for Forgot Password is: " + otp;
//         }

//         emailService.sendOtpEmail(email, subject, message);

//         return ResponseEntity.ok(Map.of("message", "OTP sent successfully"));
//     }


//     // ================= VERIFY OTP =================
//     @PostMapping("/verify-otp")
//     public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> request) {

//         String email = request.get("email");
//         String otp = request.get("otp");

//         String storedOtp = otpStorage.get(email);

//         if (storedOtp == null || !storedOtp.equals(otp)) {
//             return ResponseEntity.status(400)
//                     .body(Map.of("message", "Invalid OTP"));
//         }

//         Optional<User> user = userRepository.findByEmail(email);

//         if (user.isEmpty()) {
//             return ResponseEntity.status(404)
//                     .body(Map.of("message", "User not found"));
//         }

//         User dbUser = user.get();

//         System.out.println("OTP verified for: " + email);
//         System.out.println("User role: " + dbUser.getRole());

//         // remove OTP after successful verification
//         otpStorage.remove(email);

//         return ResponseEntity.ok(
//                 Map.of(
//                         "message", "OTP verified",
//                         "role", dbUser.getRole(),
//                         "email", dbUser.getEmail(),
//                         "username", dbUser.getUsername()
//                 )
//         );
//     }


//     // ================= RESET PASSWORD =================
//     @PostMapping("/reset-password")
//     public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {

//         String email = request.get("email");
//         String newPassword = request.get("newPassword");

//         Optional<User> user = userRepository.findByEmail(email);

//         if (user.isEmpty()) {
//             return ResponseEntity.status(404)
//                     .body(Map.of("message", "User not found"));
//         }

//         User dbUser = user.get();

//         dbUser.setPassword(newPassword);

//         userRepository.save(dbUser);

//         otpStorage.remove(email);

//         System.out.println("Password reset for: " + email);

//         return ResponseEntity.ok(
//                 Map.of("message", "Password updated successfully")
//         );
//     }
// }


//trying adding







//working all


// package com.skillforge.controller;

// import com.skillforge.model.User;
// import com.skillforge.repository.UserRepository;
// import com.skillforge.service.EmailService;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// import java.util.Map;
// import java.util.Optional;
// import java.util.HashMap;
// import java.util.Random;

// @RestController
// @RequestMapping("/api/auth")
// @CrossOrigin(origins = "http://localhost:3000")
// public class AuthController {

//     @Autowired
//     private UserRepository userRepository;

//     @Autowired
//     private EmailService emailService;

//     // Temporary OTP storage
//     private Map<String, String> otpStorage = new HashMap<>();


//     // ================= SIGNUP =================
//     @PostMapping("/signup")
//     public ResponseEntity<?> signup(@RequestBody User user) {

//         if (userRepository.findByEmail(user.getEmail()).isPresent()) {
//             return ResponseEntity.status(400)
//                     .body(Map.of("message", "User already exists"));
//         }

//         userRepository.save(user);

//         return ResponseEntity.ok(Map.of("message", "Signup successful"));
//     }


//     // ================= LOGIN =================
//     @PostMapping("/login")
//     public ResponseEntity<?> login(@RequestBody User user) {

//         Optional<User> existingUser = userRepository.findByEmail(user.getEmail());

//         if (existingUser.isEmpty()) {
//             return ResponseEntity.status(401)
//                     .body(Map.of("message", "User not found"));
//         }

//         User dbUser = existingUser.get();

//         if (!dbUser.getPassword().equals(user.getPassword())) {
//             return ResponseEntity.status(401)
//                     .body(Map.of("message", "Invalid password"));
//         }

//         System.out.println("Login success for: " + dbUser.getEmail());

//         return ResponseEntity.ok(Map.of("message", "Login successful"));
//     }


//     // ================= SEND OTP =================
//     @PostMapping("/send-otp")
//     public ResponseEntity<?> sendOtp(@RequestBody Map<String, String> request) {

//         String email = request.get("email");
//         String type = request.get("type");

//         Optional<User> user = userRepository.findByEmail(email);

//         if (user.isEmpty()) {
//             return ResponseEntity.status(404)
//                     .body(Map.of("message", "User not found"));
//         }

//         String otp = String.valueOf(100000 + new Random().nextInt(900000));

//         otpStorage.put(email, otp);

//         System.out.println("Generated OTP for " + email + " : " + otp);

//         String subject;
//         String message;

//         if ("login".equalsIgnoreCase(type)) {
//             subject = "Login OTP - SkillForge";
//             message = "Your OTP for Login is: " + otp;
//         } 
//         else {
//             subject = "Reset Password OTP - SkillForge";
//             message = "Your OTP for Forgot Password is: " + otp;
//         }

//         emailService.sendOtpEmail(email, subject, message);

//         return ResponseEntity.ok(Map.of("message", "OTP sent successfully"));
//     }


//     // ================= VERIFY OTP =================
//     @PostMapping("/verify-otp")
//     public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> request) {

//         String email = request.get("email");
//         String otp = request.get("otp");

//         String storedOtp = otpStorage.get(email);

//         if (storedOtp == null || !storedOtp.equals(otp)) {
//             return ResponseEntity.status(400)
//                     .body(Map.of("message", "Invalid OTP"));
//         }

//         Optional<User> user = userRepository.findByEmail(email);

//         if (user.isEmpty()) {
//             return ResponseEntity.status(404)
//                     .body(Map.of("message", "User not found"));
//         }

//         User dbUser = user.get();

//         System.out.println("OTP verified for: " + email);
//         System.out.println("User role: " + dbUser.getRole());

//         otpStorage.remove(email);

//         return ResponseEntity.ok(
//                 Map.of(
//                         "message", "OTP verified",
//                         "role", dbUser.getRole(),
//                         "email", dbUser.getEmail(),
//                         "username", dbUser.getUsername()
//                 )
//         );
//     }


//     // ================= RESET PASSWORD =================
//     @PostMapping("/reset-password")
//     public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {

//         String email = request.get("email");
//         String newPassword = request.get("newPassword");

//         Optional<User> user = userRepository.findByEmail(email);

//         if (user.isEmpty()) {
//             return ResponseEntity.status(404)
//                     .body(Map.of("message", "User not found"));
//         }

//         User dbUser = user.get();

//         dbUser.setPassword(newPassword);

//         userRepository.save(dbUser);

//         otpStorage.remove(email);

//         System.out.println("Password reset for: " + email);

//         return ResponseEntity.ok(
//                 Map.of("message", "Password updated successfully")
//         );
//     }


//     // ================= GET USER BY EMAIL (FOR PROFILE) =================
//     @GetMapping("/user")
//     public ResponseEntity<?> getUserByEmail(@RequestParam String email) {

//         Optional<User> user = userRepository.findByEmail(email);

//         if (user.isEmpty()) {
//             return ResponseEntity.status(404)
//                     .body(Map.of("message", "User not found"));
//         }

//         return ResponseEntity.ok(user.get());
//     }

// }


//working for userid after login



package com.skillforge.controller;

import com.skillforge.model.User;
import com.skillforge.repository.UserRepository;
import com.skillforge.service.EmailService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;
import java.util.HashMap;
import java.util.Random;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    // Temporary OTP storage
    private Map<String, String> otpStorage = new HashMap<>();


    // ================= SIGNUP =================
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody User user) {

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.status(400)
                    .body(Map.of("message", "User already exists"));
        }

        userRepository.save(user);

        return ResponseEntity.ok(Map.of("message", "Signup successful"));
    }


    // ================= LOGIN =================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {

        Optional<User> existingUser = userRepository.findByEmail(user.getEmail());

        if (existingUser.isEmpty()) {
            return ResponseEntity.status(401)
                    .body(Map.of("message", "User not found"));
        }

        User dbUser = existingUser.get();

        if (!dbUser.getPassword().equals(user.getPassword())) {
            return ResponseEntity.status(401)
                    .body(Map.of("message", "Invalid password"));
        }

        System.out.println("Login success for: " + dbUser.getEmail());

        return ResponseEntity.ok(Map.of("message", "Login successful"));
    }


    // ================= SEND OTP =================
    @PostMapping("/send-otp")
    public ResponseEntity<?> sendOtp(@RequestBody Map<String, String> request) {

        String email = request.get("email");
        String type = request.get("type");

        Optional<User> user = userRepository.findByEmail(email);

        if (user.isEmpty()) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
        }

        String otp = String.valueOf(100000 + new Random().nextInt(900000));

        otpStorage.put(email, otp);

        System.out.println("Generated OTP for " + email + " : " + otp);

        String subject;
        String message;

        if ("login".equalsIgnoreCase(type)) {
            subject = "Login OTP - SkillForge";
            message = "Your OTP for Login is: " + otp;
        } 
        else {
            subject = "Reset Password OTP - SkillForge";
            message = "Your OTP for Forgot Password is: " + otp;
        }

        emailService.sendOtpEmail(email, subject, message);

        return ResponseEntity.ok(Map.of("message", "OTP sent successfully"));
    }


    // ================= VERIFY OTP =================
    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> request) {

        String email = request.get("email");
        String otp = request.get("otp");

        String storedOtp = otpStorage.get(email);

        if (storedOtp == null || !storedOtp.equals(otp)) {
            return ResponseEntity.status(400)
                    .body(Map.of("message", "Invalid OTP"));
        }

        Optional<User> user = userRepository.findByEmail(email);

        if (user.isEmpty()) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
        }

        User dbUser = user.get();

        System.out.println("OTP verified for: " + email);
        System.out.println("User role: " + dbUser.getRole());

        otpStorage.remove(email);

        return ResponseEntity.ok(
                Map.of(
                        "message", "OTP verified",
                        "id", dbUser.getId(), 
                        "role", dbUser.getRole(),
                        "email", dbUser.getEmail(),
                        "username", dbUser.getUsername()
                )
        );
    }


    // ================= RESET PASSWORD =================
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {

        String email = request.get("email");
        String newPassword = request.get("newPassword");

        Optional<User> user = userRepository.findByEmail(email);

        if (user.isEmpty()) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
        }

        User dbUser = user.get();

        dbUser.setPassword(newPassword);

        userRepository.save(dbUser);

        otpStorage.remove(email);

        System.out.println("Password reset for: " + email);

        return ResponseEntity.ok(
                Map.of("message", "Password updated successfully")
        );
    }


    // ================= GET USER BY EMAIL (FOR PROFILE) =================
    @GetMapping("/user")
    public ResponseEntity<?> getUserByEmail(@RequestParam String email) {

        Optional<User> user = userRepository.findByEmail(email);

        if (user.isEmpty()) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
        }

        return ResponseEntity.ok(user.get());
    }

}