
package com.placement.repository;

import com.placement.model.Application;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApplicationRepository extends JpaRepository<Application, Long> {

    List<Application> findByStudentIdOrderByAppliedDateDescIdDesc(Long studentId);

    boolean existsByStudentIdAndJobId(Long studentId, Long jobId);

    List<Application> findByJob_RecruiterIdOrderByAppliedDateDescIdDesc(Long recruiterId);

}
