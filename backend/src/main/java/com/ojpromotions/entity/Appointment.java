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

/**
 * Represents a customer consultation appointment scheduled with OJ PROMOTIONS.
 * Maps to the `appointments` table in the OJPromotions database.
 */
@Entity
@Table(name = "appointments")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Human-readable reference: APT-4102 */
    @Column(name = "reference_id", unique = true, nullable = false, length = 20)
    private String referenceId;

    // ===== Customer Details =====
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

    // ===== Appointment Details =====
    @Column(name = "preferred_date", nullable = false)
    private LocalDate preferredDate;

    @Column(name = "preferred_time_slot", nullable = false, length = 50)
    private String preferredTimeSlot;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "meeting_type", nullable = false, length = 30)
    private MeetingType meetingType;

    @NotBlank
    @Column(nullable = false, length = 300)
    private String topic;

    @Column(columnDefinition = "TEXT")
    private String notes;

    // ===== Status =====
    @Builder.Default
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private AppointmentStatus status = AppointmentStatus.PENDING;

    // ===== Timestamps =====
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
}
