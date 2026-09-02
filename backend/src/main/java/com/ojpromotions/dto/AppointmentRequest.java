package com.ojpromotions.dto;

import com.ojpromotions.entity.MeetingType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

/** DTO for creating a new Appointment */
@Data
public class AppointmentRequest {

    @NotBlank(message = "Customer name is required")
    private String customerName;

    @NotBlank(message = "Email is required")
    @Email(message = "Must be a valid email address")
    private String email;

    @NotBlank(message = "Phone number is required")
    private String phone;

    @NotNull(message = "Preferred date is required")
    private LocalDate preferredDate;

    @NotBlank(message = "Preferred time slot is required")
    private String preferredTimeSlot;

    @NotNull(message = "Meeting type is required")
    private MeetingType meetingType;

    @NotBlank(message = "Topic is required")
    private String topic;

    private String notes;
}
