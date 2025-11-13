package com.case_managment_system.controller;

import java.util.List;
import org.springframework.web.bind.annotation.RequestMapping;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.case_managment_system.entity.Chowki;
import com.case_managment_system.service.ChowkiService;

@RestController
@RequestMapping("/api/chowki")
public class ChowkiController {

    @Autowired
    private ChowkiService chowkiService;

    @GetMapping
    public List<Chowki> getAllChowkis() {
        return chowkiService.getAllChowkis();
    }

    @PostMapping
    public Chowki createChowki(@RequestBody Chowki chowki) {
        return chowkiService.createChowki(chowki);
    }

    @GetMapping("/thana/{thanaId}")
public List<Chowki> getChowkisByThanaId(@PathVariable Long thanaId) {
    return chowkiService.getChowkisByThanaId(thanaId);
}

    @PutMapping("/{id}")
    public Chowki updateChowki(@PathVariable Long id, @RequestBody Chowki chowki) {
        return chowkiService.updateChowki(id, chowki);
    }

    @DeleteMapping("/{id}")
    public void deleteChowki(@PathVariable Long id) {
        chowkiService.deleteChowki(id);
    }
}
