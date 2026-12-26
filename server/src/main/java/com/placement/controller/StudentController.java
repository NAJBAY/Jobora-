
package com.placement.controller;

import com.placement.model.Student;
import com.placement.repository.StudentRepository;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentRepository repo;

    public StudentController(StudentRepository repo) {
        this.repo = repo;
    }

    private Student currentStudent(Authentication authentication) {
        if (authentication == null
                || !(authentication.getPrincipal() instanceof Student student)) {
            return null;
        }

        return student;
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> get(
            @PathVariable Long id,
            Authentication authentication) {

        Student current = currentStudent(authentication);

        if (current == null || !current.getId().equals(id)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return repo.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(
            @PathVariable Long id,
            @RequestBody Student in,
            Authentication authentication) {

        Student current = currentStudent(authentication);

        if (current == null || !"STUDENT".equals(current.getRole())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        if (!current.getId().equals(id)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return repo.findById(id).map(s -> {
            s.setName(in.getName());
            s.setPhone(in.getPhone());
            s.setCollege(in.getCollege());
            s.setDegree(in.getDegree());
            s.setGraduationYear(in.getGraduationYear());
            s.setSkills(in.getSkills());

            Student saved = repo.save(s);

            // keep the logged-in session copy up to date
            current.setName(saved.getName());
            current.setPhone(saved.getPhone());
            current.setCollege(saved.getCollege());
            current.setDegree(saved.getDegree());
            current.setGraduationYear(saved.getGraduationYear());
            current.setSkills(saved.getSkills());

            return ResponseEntity.ok(saved);
        }).orElse(ResponseEntity.notFound().build());
    }
}
