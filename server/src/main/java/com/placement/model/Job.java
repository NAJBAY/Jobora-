package com.placement.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "jobs")
public class Job {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String companyName, jobTitle, location, jobType, experience, skills;
    @Column(columnDefinition = "TEXT") private String description;
    private LocalDate postedDate;
    @Column(name = "recruiter_id")
    private Long recruiterId;

    public Long getId() { return id; } public void setId(Long v) { id = v; }
    public String getCompanyName() { return companyName; } public void setCompanyName(String v) { companyName = v; }
    public String getJobTitle() { return jobTitle; } public void setJobTitle(String v) { jobTitle = v; }
    public String getLocation() { return location; } public void setLocation(String v) { location = v; }
    public String getJobType() { return jobType; } public void setJobType(String v) { jobType = v; }
    public String getExperience() { return experience; } public void setExperience(String v) { experience = v; }
    public String getSkills() { return skills; } public void setSkills(String v) { skills = v; }
    public String getDescription() { return description; } public void setDescription(String v) { description = v; }
    public LocalDate getPostedDate() { return postedDate; } public void setPostedDate(LocalDate v) { postedDate = v; }
    public Long getRecruiterId() { return recruiterId; }
    public void setRecruiterId(Long v) { recruiterId = v; }
}
