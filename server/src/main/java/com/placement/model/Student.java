package com.placement.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;

@Entity
@Table(name = "students")
public class Student {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    @Column(unique = true) private String email;
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;
    private String phone, college, degree, graduationYear, skills;
    private String role = "STUDENT";

    public Long getId() { return id; } public void setId(Long v) { id = v; }
    public String getName() { return name; } public void setName(String v) { name = v; }
    public String getEmail() { return email; } public void setEmail(String v) { email = v; }
    public String getPassword() { return password; } public void setPassword(String v) { password = v; }
    public String getPhone() { return phone; } public void setPhone(String v) { phone = v; }
    public String getCollege() { return college; } public void setCollege(String v) { college = v; }
    public String getDegree() { return degree; } public void setDegree(String v) { degree = v; }
    public String getGraduationYear() { return graduationYear; } public void setGraduationYear(String v) { graduationYear = v; }
    public String getSkills() { return skills; } public void setSkills(String v) { skills = v; }
    public String getRole() { return role; }
    public void setRole(String v) { role = v; }
}
