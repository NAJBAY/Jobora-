
package com.placement.repository;

import com.placement.model.Job;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobRepository extends JpaRepository<Job, Long> {

    List<Job> findAllByOrderByPostedDateDescIdDesc();

    List<Job> findByRecruiterIdOrderByPostedDateDescIdDesc(Long recruiterId);

}
