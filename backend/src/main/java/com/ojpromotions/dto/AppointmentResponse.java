package com.ojpromotions.dto;

import com.ojpromotions.entity.AppointmentStatus;
import com.ojpromotions.entity.MeetingType;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

/** DTO for reading Appointment data */
@Data
public class AppointmentResponse {
    private Long id;
    private String referenceId;
    private String customerName;
    private String email;
    private String phone;
    private LocalDate preferredDate;
    private String preferredTimeSlot;
    private MeetingType meetingType;
    private String topic;
    private String notes;
    private AppointmentStatus status;
    private LocalDateTime createdAt;
}
