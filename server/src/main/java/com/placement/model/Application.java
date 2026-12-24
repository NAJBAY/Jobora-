package com.placement.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "applications")
public class Application {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long studentId;
    @ManyToOne(fetch = FetchType.EAGER) @JoinColumn(name = "job_id", nullable = false)
    private Job job;
    private String applicantName, applicantEmail, applicantPhone, applicantSkills, resumeLink, status;
    @Column(columnDefinition = "TEXT") private String coverLetter;
    private LocalDate appliedDate;

    public Long getId() { return id; } public void setId(Long v) { id = v; }
    public Long getStudentId() { return studentId; } public void setStudentId(Long v) { studentId = v; }
    public Job getJob() { return job; } public void setJob(Job v) { job = v; }
    public String getApplicantName() { return applicantName; } public void setApplicantName(String v) { applicantName = v; }
    public String getApplicantEmail() { return applicantEmail; } public void setApplicantEmail(String v) { applicantEmail = v; }
    public String getApplicantPhone() { return applicantPhone; } public void setApplicantPhone(String v) { applicantPhone = v; }
    public String getApplicantSkills() { return applicantSkills; } public void setApplicantSkills(String v) { applicantSkills = v; }
    public String getResumeLink() { return resumeLink; } public void setResumeLink(String v) { resumeLink = v; }
    public String getCoverLetter() { return coverLetter; } public void setCoverLetter(String v) { coverLetter = v; }
    public String getStatus() { return status; } public void setStatus(String v) { status = v; }
    public LocalDate getAppliedDate() { return appliedDate; } public void setAppliedDate(LocalDate v) { appliedDate = v; }
}
