package com.ojpromotions.service;

import com.ojpromotions.dto.AppointmentRequest;
import com.ojpromotions.dto.AppointmentResponse;
import com.ojpromotions.entity.Appointment;
import com.ojpromotions.entity.AppointmentStatus;
import com.ojpromotions.repository.AppointmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.ThreadLocalRandom;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;

    public List<AppointmentResponse> getAllAppointments() {
        return appointmentRepository.findAll().stream()
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public AppointmentResponse createAppointment(AppointmentRequest request) {
        String referenceId = generateReferenceId();

        Appointment appointment = Appointment.builder()
                .referenceId(referenceId)
                .customerName(request.getCustomerName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .preferredDate(request.getPreferredDate())
                .preferredTimeSlot(request.getPreferredTimeSlot())
                .meetingType(request.getMeetingType())
                .topic(request.getTopic())
                .notes(request.getNotes())
                .status(AppointmentStatus.PENDING)
                .build();

        return toResponse(appointmentRepository.save(appointment));
    }

    @Transactional
    public AppointmentResponse updateStatus(Long id, AppointmentStatus status) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found: " + id));
        appointment.setStatus(status);
        return toResponse(appointmentRepository.save(appointment));
    }

    public Optional<AppointmentResponse> findByReferenceId(String referenceId) {
        return appointmentRepository.findByReferenceId(referenceId).map(this::toResponse);
    }

    private String generateReferenceId() {
        String ref;
        do {
            int num = ThreadLocalRandom.current().nextInt(1000, 9999);
            ref = "APT-" + num;
        } while (appointmentRepository.findByReferenceId(ref).isPresent());
        return ref;
    }

    public AppointmentResponse toResponse(Appointment apt) {
        AppointmentResponse resp = new AppointmentResponse();
        resp.setId(apt.getId());
        resp.setReferenceId(apt.getReferenceId());
        resp.setCustomerName(apt.getCustomerName());
        resp.setEmail(apt.getEmail());
        resp.setPhone(apt.getPhone());
        resp.setPreferredDate(apt.getPreferredDate());
        resp.setPreferredTimeSlot(apt.getPreferredTimeSlot());
        resp.setMeetingType(apt.getMeetingType());
        resp.setTopic(apt.getTopic());
        resp.setNotes(apt.getNotes());
        resp.setStatus(apt.getStatus());
        resp.setCreatedAt(apt.getCreatedAt());
        return resp;
    }
}
