
package com.case_managment_system.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.case_managment_system.entity.FIR;
import com.case_managment_system.repository.FIRRepository;

@Service
public class FIRService {

    @Autowired
    private FIRRepository firRepository;

    public FIR createFIR(FIR fir) {
        return firRepository.save(fir);
    }

    public List<FIR> getFIRsByCaseId(Long caseId) {
        return firRepository.findByaCase_Id(caseId);
    }

    public FIR getFIRById(Long id) {
        return firRepository.findById(id).orElse(null);
    }
}

