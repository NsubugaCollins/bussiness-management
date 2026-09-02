package com.ojpromotions.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;

/** DTO for creating a new Booking (received from React frontend) */
@Data
public class BookingRequest {

    @NotBlank(message = "Customer name is required")
    private String customerName;

    @NotBlank(message = "Email is required")
    @Email(message = "Must be a valid email address")
    private String email;

    @NotBlank(message = "Phone number is required")
    private String phone;

    private String company;

    @NotEmpty(message = "At least one service must be selected")
    private List<Long> serviceIds;

    @NotBlank(message = "Event type is required")
    private String eventType;

    @NotBlank(message = "Venue location is required")
    private String venueLocation;

    @NotNull(message = "Event date is required")
    private LocalDate eventDate;

    @Min(value = 1, message = "Duration must be at least 1 day")
    private Integer durationDays = 1;

    private String customRequirements;

    @NotNull(message = "Estimated cost is required")
    @Positive(message = "Estimated cost must be positive")
    private Double estimatedCost;
}
