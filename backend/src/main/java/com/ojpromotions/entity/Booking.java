package com.ojpromotions.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Represents a customer service booking for OJ PROMOTIONS.
 * Maps to the `bookings` table in the OJPromotions database.
 *
 * The booking reference is auto-generated in the format: OJ-XXXX
 */
@Entity
@Table(name = "bookings")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Human-readable reference ID: OJ-8492 */
    @Column(name = "reference_id", unique = true, nullable = false, length = 20)
    private String referenceId;

    // ===== Customer Information =====
    @NotBlank
    @Column(name = "customer_name", nullable = false, length = 150)
    private String customerName;

    @NotBlank
    @Email
    @Column(nullable = false, length = 200)
    private String email;

    @NotBlank
    @Column(nullable = false, length = 30)
    private String phone;

    @Column(length = 200)
    private String company;

    // ===== Event / Project Details =====
    @NotBlank
    @Column(name = "event_type", nullable = false, length = 300)
    private String eventType;

    @NotBlank
    @Column(name = "venue_location", nullable = false, length = 300)
    private String venueLocation;

    @NotNull
    @Column(name = "event_date", nullable = false)
    private LocalDate eventDate;

    @Builder.Default
    @Column(name = "duration_days", nullable = false)
    private Integer durationDays = 1;

    @Column(name = "custom_requirements", columnDefinition = "TEXT")
    private String customRequirements;

    // ===== Financial =====
    @Column(name = "estimated_cost", nullable = false)
    private Double estimatedCost;

    // ===== Assignment =====
    @Column(name = "assigned_engineer", length = 200)
    private String assignedEngineer;

    // ===== Status =====
    @Builder.Default
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private BookingStatus status = BookingStatus.PENDING_REVIEW;

    // ===== Timestamps =====
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    // ===== Relationship: Many bookings can include many services =====
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
        name = "booking_services",
        joinColumns = @JoinColumn(name = "booking_id"),
        inverseJoinColumns = @JoinColumn(name = "service_id")
    )
    @Builder.Default
    private List<Service> services = new ArrayList<>();
}
