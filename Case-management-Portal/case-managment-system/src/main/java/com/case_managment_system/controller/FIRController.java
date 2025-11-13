
package com.case_managment_system.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.case_managment_system.entity.FIR;
import com.case_managment_system.service.FIRService;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/firs")
public class FIRController {

    @Autowired
    private FIRService firService;

    @PostMapping
    public ResponseEntity<FIR> createFIR(@RequestBody FIR fir) {
        return ResponseEntity.ok(firService.createFIR(fir));
    }

    @GetMapping("/case/{caseId}")
    public ResponseEntity<List<FIR>> getFIRsByCase(@PathVariable Long caseId) {
        return ResponseEntity.ok(firService.getFIRsByCaseId(caseId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<FIR> getFIRById(@PathVariable Long id) {
        FIR fir = firService.getFIRById(id);
        return fir != null ? ResponseEntity.ok(fir) : ResponseEntity.notFound().build();
    }
}
