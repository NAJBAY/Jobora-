
package com.placement.controller;

import com.placement.model.Application;
import com.placement.model.Student;
import com.placement.repository.ApplicationRepository;
import com.placement.repository.JobRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationRepository apps;
    private final JobRepository jobs;
    private final com.placement.repository.StudentRepository students;

    private static final Set<String> VALID_STATUSES = Set.of(
        "Applied", "Under Review", "Shortlisted", "Rejected", "Selected"
    );

    public ApplicationController(
            ApplicationRepository apps,
            JobRepository jobs,
            com.placement.repository.StudentRepository students) {
        this.students = students;
        this.apps = apps;
        this.jobs = jobs;
    }

    public record ApplyRequest(
        Long jobId,
        Long studentId,
        String applicantName,
        String applicantEmail,
        String applicantPhone,
        String applicantSkills,
        String resumeLink,
        String coverLetter
    ) {}

    private Student currentStudent(Authentication authentication) {
        if (authentication == null
                || !(authentication.getPrincipal() instanceof Student student)) {
            return null;
        }
        return student;
    }

    // Use what was typed in the form; fall back to the saved profile.
    private static String pick(String typed, String saved) {
        return typed == null || typed.isBlank() ? saved : typed.trim();
    }

    @GetMapping
    public ResponseEntity<?> list(Authentication authentication) {
        Student student = currentStudent(authentication);

        if (student == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        if ("RECRUITER".equals(student.getRole())) {
            return ResponseEntity.ok(
                apps.findByJob_RecruiterIdOrderByAppliedDateDescIdDesc(student.getId())
            );
        }

        return ResponseEntity.ok(
            apps.findByStudentIdOrderByAppliedDateDescIdDesc(student.getId())
        );
    }

    @PostMapping
    public ResponseEntity<?> apply(
            @RequestBody ApplyRequest r,
            Authentication authentication) {

        Student student = currentStudent(authentication);

        if (student == null || !"STUDENT".equals(student.getRole())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        if (r.jobId() == null) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", "Job ID is required"));
        }

        var job = jobs.findById(r.jobId()).orElse(null);

        if (job == null) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", "Job not found"));
        }

        if (apps.existsByStudentIdAndJobId(student.getId(), r.jobId())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(Map.of("error", "Already applied"));
        }

        student = students.findById(student.getId()).orElse(student);

        var a = new Application();
        a.setJob(job);
        a.setStudentId(student.getId());
        a.setApplicantName(pick(r.applicantName(), student.getName()));
        a.setApplicantEmail(pick(r.applicantEmail(), student.getEmail()));
        a.setApplicantPhone(pick(r.applicantPhone(), student.getPhone()));
        a.setApplicantSkills(pick(r.applicantSkills(), student.getSkills()));
        a.setResumeLink(r.resumeLink());
        a.setCoverLetter(r.coverLetter());
        a.setStatus("Applied");
        a.setAppliedDate(LocalDate.now());

        return ResponseEntity.status(HttpStatus.CREATED).body(apps.save(a));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<?> status(
            @PathVariable Long id,
            @RequestBody Map<String, String> body,
            Authentication authentication) {

        Student recruiter = currentStudent(authentication);

        if (recruiter == null || !"RECRUITER".equals(recruiter.getRole())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        String newStatus = body.get("status");

        if (newStatus == null || !VALID_STATUSES.contains(newStatus)) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", "Invalid application status"));
        }

        var application = apps.findById(id).orElse(null);

        if (application == null) {
            return ResponseEntity.notFound().build();
        }

        if (application.getJob().getRecruiterId() == null
                || !application.getJob().getRecruiterId().equals(recruiter.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        application.setStatus(newStatus);

        return ResponseEntity.ok(apps.save(application));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> withdraw(
            @PathVariable Long id,
            Authentication authentication) {

        Student student = currentStudent(authentication);

        if (student == null || !"STUDENT".equals(student.getRole())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        var application = apps.findById(id).orElse(null);

        if (application == null) {
            return ResponseEntity.notFound().build();
        }

        if (!student.getId().equals(application.getStudentId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        apps.delete(application);

        return ResponseEntity.noContent().build();
    }
}
