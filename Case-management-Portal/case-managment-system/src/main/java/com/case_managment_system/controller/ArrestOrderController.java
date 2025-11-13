

package com.case_managment_system.controller;

import com.case_managment_system.dto.ArrestOrderResponseDTO;
import com.case_managment_system.entity.ArrestOrder;
import com.case_managment_system.service.ArrestOrderService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/arrest-orders")
public class ArrestOrderController {

    @Autowired private ArrestOrderService orderService;

    @PostMapping("/issue")
    public ResponseEntity<ArrestOrder> issue(
        @RequestParam Long caseId,
        @RequestParam Long judgeId,
        @RequestParam String reason
    ) {
        ArrestOrder order = orderService.issueOrder(caseId, judgeId, reason);
        return ResponseEntity.ok(order);
    }

    @GetMapping("/officer/orders")
    public ResponseEntity<List<ArrestOrderResponseDTO>> getOrdersForOfficer(@RequestParam Long userId) {
        return ResponseEntity.ok(orderService.getOrdersForOfficer(userId));
    }
}
