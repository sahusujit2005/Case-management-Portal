package com.case_managment_system.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.case_managment_system.entity.Chowki;
import com.case_managment_system.repository.ChowkiRepository;

import jakarta.transaction.Transactional;

@Service
public class ChowkiService {

    @Autowired
    private ChowkiRepository chowkiRepository;
    @Transactional
    public List<Chowki> getAllChowkis() {
        return chowkiRepository.findAll();
    }
    
    public List<Chowki> getChowkisByThanaId(Long thanaId) {
        return chowkiRepository.findByThanaId(thanaId);
    }
    

    public Chowki getChowkiById(Long id) {
        return chowkiRepository.findById(id).orElse(null);
    }

    public Chowki createChowki(Chowki chowki) {
        return chowkiRepository.save(chowki);
    }

    public Chowki updateChowki(Long id, Chowki chowki) {
        chowki.setId(id);
        return chowkiRepository.save(chowki);
    }

    public void deleteChowki(Long id) {
        chowkiRepository.deleteById(id);
    }
}
