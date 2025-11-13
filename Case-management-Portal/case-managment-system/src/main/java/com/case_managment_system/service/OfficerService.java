package com.case_managment_system.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.case_managment_system.entity.Officer;
import com.case_managment_system.repository.OfficerRepository;

@Service
public class OfficerService {

    @Autowired
    private OfficerRepository officerRepository;

    public List<Officer> getAllOfficers() {
        return officerRepository.findAll();
    }

    public Officer getOfficerById(Long id) {
        return officerRepository.findById(id).orElse(null);
    }

    public Officer createOfficer(Officer officer) {
        return officerRepository.save(officer);
    }

    public Officer updateOfficer(Long id, Officer officer) {
        officer.setId(id);
        return officerRepository.save(officer);
    }

    public void deleteOfficer(Long id) {
        officerRepository.deleteById(id);
    }
}
