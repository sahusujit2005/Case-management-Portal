
package com.case_managment_system.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.case_managment_system.entity.Thana;
import com.case_managment_system.repository.ThanaRepository;

@Service
public class ThanaService {

    @Autowired
    private ThanaRepository thanaRepository;

    public List<Thana> getAllThanas() {
        return thanaRepository.findAll();
    }

    public Thana getThanaById(Long id) {
        return thanaRepository.findById(id).orElse(null);
    }

    public Thana createThana(Thana thana) {
        return thanaRepository.save(thana);
    }

    public Thana updateThana(Long id, Thana thana) {
        thana.setId(id);
        if (thana.getChowkis() != null) {
            thana.getChowkis().forEach(chowki -> chowki.setThana(thana));
        }
        return thanaRepository.save(thana);
    }

    public void deleteThana(Long id) {
        thanaRepository.deleteById(id);
    }

    public Optional<Thana> findThanaByDistrictAndState(String district, String state) {
        return Optional.empty();
    }

    public Thana save(Thana thana) {
        return thanaRepository.save(thana);
    }
}

