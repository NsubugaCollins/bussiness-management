package com.ojpromotions.controller;

import com.ojpromotions.dto.BookingRequest;
import com.ojpromotions.dto.BookingResponse;
import com.ojpromotions.entity.BookingStatus;
import com.ojpromotions.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST Controller for OJ PROMOTIONS Bookings.
 *
 * POST   /api/bookings                          → Create new booking
 * GET    /api/bookings                          → All bookings (admin)
 * GET    /api/bookings/track?query=OJ-1234      → Track by ref ID or email
 * PATCH  /api/bookings/{id}/status              → Update status (admin)
 */
@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    /** Create a new service booking */
    @PostMapping
    public ResponseEntity<BookingResponse> createBooking(@Valid @RequestBody BookingRequest request) {
        BookingResponse response = bookingService.createBooking(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /** Get all bookings — for Admin Dashboard */
    @GetMapping
    public ResponseEntity<List<BookingResponse>> getAllBookings() {
        return ResponseEntity.ok(bookingService.getAllBookings());
    }

    /** Track a booking by referenceId or email */
    @GetMapping("/track")
    public ResponseEntity<BookingResponse> trackBooking(@RequestParam String query) {
        return bookingService.findByReferenceIdOrEmail(query)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /** Admin: Update booking status and optionally assign engineer */
    @PatchMapping("/{id}/status")
    public ResponseEntity<BookingResponse> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {

        String statusStr = body.get("status");
        String engineer = body.get("assignedEngineer");

        if (statusStr == null) {
            return ResponseEntity.badRequest().build();
        }

        BookingStatus status;
        try {
            status = BookingStatus.valueOf(statusStr.toUpperCase().replace(" ", "_").replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }

        return ResponseEntity.ok(bookingService.updateBookingStatus(id, status, engineer));
    }
}
