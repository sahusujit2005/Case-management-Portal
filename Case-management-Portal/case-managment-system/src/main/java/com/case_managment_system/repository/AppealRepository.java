
package com.case_managment_system.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.case_managment_system.entity.Appeal;

public interface AppealRepository extends JpaRepository<Appeal, Long> {
    List<Appeal> findByaCase_Id(Long caseId);


}
