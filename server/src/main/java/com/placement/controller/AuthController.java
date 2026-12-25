
package com.placement.controller;

import com.placement.model.Student;
import com.placement.repository.StudentRepository;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final StudentRepository students;
    private final PasswordEncoder passwordEncoder;
    private final SecurityContextRepository securityContextRepository;

    public AuthController(
            StudentRepository students,
            PasswordEncoder passwordEncoder,
            SecurityContextRepository securityContextRepository) {
        this.students = students;
        this.passwordEncoder = passwordEncoder;
        this.securityContextRepository = securityContextRepository;
    }
    @GetMapping("/csrf")
    public Map<String, String> csrf(
            org.springframework.security.web.csrf.CsrfToken token) {
        return Map.of("token", token.getToken());
    }
    @GetMapping("/me")
    public ResponseEntity<?> currentUser() {
        var authentication = SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null
                || !authentication.isAuthenticated()
                || !(authentication.getPrincipal() instanceof Student)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        Long id = ((Student) authentication.getPrincipal()).getId();
        return students.findById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(HttpStatus.UNAUTHORIZED).build());
    }
    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody Map<String, String> body,
            HttpServletRequest request,
            HttpServletResponse response) {

        String email = body.getOrDefault("email", "").trim();
        String password = body.getOrDefault("password", "");

        Student student = students.findByEmailIgnoreCase(email).orElse(null);

        if (student == null || student.getPassword() == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Invalid email or password"));
        }

        String storedPassword = student.getPassword();
        boolean matches;

        if (storedPassword.startsWith("$2a$")
                || storedPassword.startsWith("$2b$")
                || storedPassword.startsWith("$2y$")) {
            matches = passwordEncoder.matches(password, storedPassword);
        } else {
            matches = storedPassword.equals(password);

            if (matches) {
                student.setPassword(passwordEncoder.encode(password));
                students.save(student);
            }
        }

        if (!matches) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Invalid email or password"));
        }

        String role = student.getRole() == null ? "STUDENT" : student.getRole();

        var authentication = new UsernamePasswordAuthenticationToken(
                student,
                null,
                List.of(new SimpleGrantedAuthority("ROLE_" + role))
        );

        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(authentication);
        SecurityContextHolder.setContext(context);

        request.getSession();
        request.changeSessionId();
        securityContextRepository.saveContext(context, request, response);

        return ResponseEntity.ok(student);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(
         HttpServletRequest request,
         HttpServletResponse response) {

    SecurityContextHolder.clearContext();

    var session = request.getSession(false);

    if (session != null) {
        session.invalidate();
    }

    return ResponseEntity.ok(Map.of("message", "Logged out"));
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Student student) {

        if (student.getName() == null || student.getName().isBlank()
                || student.getEmail() == null || student.getPassword() == null
                || student.getPassword().length() < 6) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Name, valid email and password of at least 6 characters are required"));
        }

        student.setEmail(student.getEmail().trim());

        if (students.findByEmailIgnoreCase(student.getEmail()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Email already registered"));
        }

        student.setId(null);
        student.setRole("STUDENT");
        student.setPassword(passwordEncoder.encode(student.getPassword()));

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(students.save(student));
    }
}
