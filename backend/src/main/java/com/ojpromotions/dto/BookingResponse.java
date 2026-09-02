package com.ojpromotions.dto;

import com.ojpromotions.entity.BookingStatus;
import com.ojpromotions.entity.ServiceCategory;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

/** DTO for reading Booking data (sent to the React frontend) */
@Data
public class BookingResponse {
    private Long id;
    private String referenceId;
    private String customerName;
    private String email;
    private String phone;
    private String company;
    private String eventType;
    private String venueLocation;
    private LocalDate eventDate;
    private Integer durationDays;
    private String customRequirements;
    private Double estimatedCost;
    private String assignedEngineer;
    private BookingStatus status;
    private LocalDateTime createdAt;
    private List<ServiceSummary> services;

    @Data
    public static class ServiceSummary {
        private Long id;
        private String name;
        private ServiceCategory category;
        private String categoryName;
    }
}
