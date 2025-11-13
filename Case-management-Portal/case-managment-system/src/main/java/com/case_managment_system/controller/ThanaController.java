

package com.case_managment_system.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import com.case_managment_system.entity.Thana;
import com.case_managment_system.entity.LocationForThana;
import com.case_managment_system.service.ThanaService;
import com.case_managment_system.service.LocationForThanaService;
import org.springframework.http.ResponseEntity;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/thana")
public class ThanaController {

    @Autowired private ThanaService thanaService;
    @Autowired private LocationForThanaService locationService;

    @GetMapping
    public List<Thana> getAll() {
        return thanaService.getAllThanas();
    }

    @PostMapping
    public ResponseEntity<Thana> create(@RequestBody Thana dto) {
        LocationForThana loc = locationService.createLocation(dto.getLocation());
        dto.setLocation(loc);
        Thana saved = thanaService.save(dto);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Thana> update(@PathVariable Long id, @RequestBody Thana dto) {
        dto.setId(id);
        Thana updated = thanaService.save(dto);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        thanaService.deleteThana(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/find")
    public ResponseEntity<Thana> find(@RequestParam String district, @RequestParam String state) {
        Optional<Thana> opt = thanaService.findThanaByDistrictAndState(district, state);
        return opt.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
}
