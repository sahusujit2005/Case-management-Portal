package com.case_managment_system.repository;


import com.case_managment_system.entity.ArrestOrder;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ArrestOrderRepository extends JpaRepository<ArrestOrder, Long> {
    List<ArrestOrder> findBySentTo_Id(Long thanaId); 


}
