
package com.placement.controller;

import com.placement.model.Job;
import com.placement.model.Student;
import com.placement.repository.JobRepository;

import java.time.LocalDate;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobRepository repo;

    public JobController(JobRepository repo) {
        this.repo = repo;
    }

    private Student currentRecruiter(Authentication authentication) {
        if (authentication == null
                || !(authentication.getPrincipal() instanceof Student student)
                || !"RECRUITER".equals(student.getRole())) {
            return null;
        }

        return student;
    }

    @GetMapping
    public java.util.List<Job> all() {
        return repo.findAllByOrderByPostedDateDescIdDesc();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Job> one(@PathVariable Long id) {
        return repo.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> create(
            @RequestBody Job job,
            Authentication authentication) {

        Student recruiter = currentRecruiter(authentication);

        if (recruiter == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        job.setId(null);
        job.setRecruiterId(recruiter.getId());
        job.setPostedDate(LocalDate.now());

        return ResponseEntity.status(HttpStatus.CREATED)
            .body(repo.save(job));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(
            @PathVariable Long id,
            @RequestBody Job updatedJob,
            Authentication authentication) {

        Student recruiter = currentRecruiter(authentication);

        if (recruiter == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        Job existing = repo.findById(id).orElse(null);

        if (existing == null) {
            return ResponseEntity.notFound().build();
        }

        if (existing.getRecruiterId() == null
                || !existing.getRecruiterId().equals(recruiter.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        existing.setCompanyName(updatedJob.getCompanyName());
        existing.setJobTitle(updatedJob.getJobTitle());
        existing.setLocation(updatedJob.getLocation());
        existing.setJobType(updatedJob.getJobType());
        existing.setExperience(updatedJob.getExperience());
        existing.setSkills(updatedJob.getSkills());
        existing.setDescription(updatedJob.getDescription());

        return ResponseEntity.ok(repo.save(existing));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(
            @PathVariable Long id,
            Authentication authentication) {

        Student recruiter = currentRecruiter(authentication);

        if (recruiter == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        Job job = repo.findById(id).orElse(null);

        if (job == null) {
            return ResponseEntity.notFound().build();
        }

        if (job.getRecruiterId() == null
                || !job.getRecruiterId().equals(recruiter.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        repo.delete(job);

        return ResponseEntity.noContent().build();
    }
}
