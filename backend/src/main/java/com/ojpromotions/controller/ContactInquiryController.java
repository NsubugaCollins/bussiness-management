package com.ojpromotions.controller;

import com.ojpromotions.dto.ContactInquiryRequest;
import com.ojpromotions.entity.ContactInquiry;
import com.ojpromotions.service.ContactInquiryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for OJ PROMOTIONS Contact Form Inquiries.
 */
@RestController
@RequestMapping("/api/inquiries")
@RequiredArgsConstructor
public class ContactInquiryController {

    private final ContactInquiryService service;

    @PostMapping
    public ResponseEntity<ContactInquiry> submitInquiry(@Valid @RequestBody ContactInquiryRequest request) {
        ContactInquiry inquiry = service.submit(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(inquiry);
    }

    @GetMapping
    public ResponseEntity<List<ContactInquiry>> getAllInquiries() {
        return ResponseEntity.ok(service.getAllInquiries());
    }

    @PatchMapping("/{id}/read")
    public ResponseEntity<Void> markAsRead(@PathVariable Long id) {
        service.markAsRead(id);
        return ResponseEntity.noContent().build();
    }
}
