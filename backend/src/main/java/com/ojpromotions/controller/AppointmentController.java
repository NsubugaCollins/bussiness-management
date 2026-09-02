package com.ojpromotions.controller;

import com.ojpromotions.dto.AppointmentRequest;
import com.ojpromotions.dto.AppointmentResponse;
import com.ojpromotions.entity.AppointmentStatus;
import com.ojpromotions.service.AppointmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST Controller for OJ PROMOTIONS Consultation Appointments.
 *
 * POST   /api/appointments                → Schedule new appointment
 * GET    /api/appointments                → List all appointments (admin)
 * GET    /api/appointments/{referenceId}  → Find by reference ID
 * PATCH  /api/appointments/{id}/status    → Update appointment status
 */
@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping
    public ResponseEntity<AppointmentResponse> createAppointment(@Valid @RequestBody AppointmentRequest request) {
        AppointmentResponse response = appointmentService.createAppointment(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<AppointmentResponse>> getAllAppointments() {
        return ResponseEntity.ok(appointmentService.getAllAppointments());
    }

    @GetMapping("/{referenceId}")
    public ResponseEntity<AppointmentResponse> getByReferenceId(@PathVariable String referenceId) {
        return appointmentService.findByReferenceId(referenceId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<AppointmentResponse> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {

        String statusStr = body.get("status");
        if (statusStr == null) {
            return ResponseEntity.badRequest().build();
        }

        AppointmentStatus status;
        try {
            status = AppointmentStatus.valueOf(statusStr.toUpperCase().replace(" ", "_"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }

        return ResponseEntity.ok(appointmentService.updateStatus(id, status));
    }
}
