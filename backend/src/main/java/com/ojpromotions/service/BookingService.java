package com.ojpromotions.service;

import com.ojpromotions.dto.BookingRequest;
import com.ojpromotions.dto.BookingResponse;
import com.ojpromotions.entity.Booking;
import com.ojpromotions.entity.BookingStatus;
import com.ojpromotions.entity.Service;
import com.ojpromotions.repository.BookingRepository;
import com.ojpromotions.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.ThreadLocalRandom;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final ServiceRepository serviceRepository;

    /** Fetch all bookings ordered by newest first */
    public List<BookingResponse> getAllBookings() {
        return bookingRepository.findAll().stream()
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /** Lookup a booking by referenceId or email (for the tracker) */
    public Optional<BookingResponse> findByReferenceIdOrEmail(String query) {
        return bookingRepository.findByReferenceIdOrEmail(query)
                .map(this::toResponse);
    }

    /** Create a new booking */
    @Transactional
    public BookingResponse createBooking(BookingRequest request) {
        List<Service> services = serviceRepository.findAllById(request.getServiceIds());

        String referenceId = generateReferenceId();

        Booking booking = Booking.builder()
                .referenceId(referenceId)
                .customerName(request.getCustomerName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .company(request.getCompany())
                .services(services)
                .eventType(request.getEventType())
                .venueLocation(request.getVenueLocation())
                .eventDate(request.getEventDate())
                .durationDays(request.getDurationDays())
                .customRequirements(request.getCustomRequirements())
                .estimatedCost(request.getEstimatedCost())
                .status(BookingStatus.PENDING_REVIEW)
                .build();

        return toResponse(bookingRepository.save(booking));
    }

    /** Update booking status (admin action) */
    @Transactional
    public BookingResponse updateBookingStatus(Long id, BookingStatus status, String engineer) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found: " + id));

        booking.setStatus(status);
        if (engineer != null && !engineer.isBlank()) {
            booking.setAssignedEngineer(engineer);
        }

        return toResponse(bookingRepository.save(booking));
    }

    /** Generate unique OJ-XXXX reference ID */
    private String generateReferenceId() {
        String ref;
        do {
            int num = ThreadLocalRandom.current().nextInt(1000, 9999);
            ref = "OJ-" + num;
        } while (bookingRepository.findByReferenceId(ref).isPresent());
        return ref;
    }

    /** Map Booking entity → BookingResponse DTO */
    public BookingResponse toResponse(Booking booking) {
        BookingResponse resp = new BookingResponse();
        resp.setId(booking.getId());
        resp.setReferenceId(booking.getReferenceId());
        resp.setCustomerName(booking.getCustomerName());
        resp.setEmail(booking.getEmail());
        resp.setPhone(booking.getPhone());
        resp.setCompany(booking.getCompany());
        resp.setEventType(booking.getEventType());
        resp.setVenueLocation(booking.getVenueLocation());
        resp.setEventDate(booking.getEventDate());
        resp.setDurationDays(booking.getDurationDays());
        resp.setCustomRequirements(booking.getCustomRequirements());
        resp.setEstimatedCost(booking.getEstimatedCost());
        resp.setAssignedEngineer(booking.getAssignedEngineer());
        resp.setStatus(booking.getStatus());
        resp.setCreatedAt(booking.getCreatedAt());

        List<BookingResponse.ServiceSummary> summaries = booking.getServices().stream().map(s -> {
            BookingResponse.ServiceSummary ss = new BookingResponse.ServiceSummary();
            ss.setId(s.getId());
            ss.setName(s.getName());
            ss.setCategory(s.getCategory());
            ss.setCategoryName(s.getCategoryName());
            return ss;
        }).collect(Collectors.toList());

        resp.setServices(summaries);
        return resp;
    }
}
