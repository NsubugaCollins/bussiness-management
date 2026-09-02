package com.ojpromotions.service;

import com.ojpromotions.dto.DashboardStats;
import com.ojpromotions.entity.AppointmentStatus;
import com.ojpromotions.entity.BookingStatus;
import com.ojpromotions.repository.AppointmentRepository;
import com.ojpromotions.repository.BookingRepository;
import com.ojpromotions.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DashboardService {

    private final BookingRepository bookingRepository;
    private final AppointmentRepository appointmentRepository;
    private final ServiceRepository serviceRepository;

    public DashboardStats getStats() {
        long totalBookings = bookingRepository.count();
        long pendingBookings = bookingRepository.countByStatus(BookingStatus.PENDING_REVIEW);
        long activeBookings = bookingRepository.countByStatus(BookingStatus.IN_PROGRESS);
        long completedBookings = bookingRepository.countByStatus(BookingStatus.COMPLETED);
        Double revenuePipeline = bookingRepository.sumRevenuePipeline();
        long pendingAppointments = appointmentRepository.countByStatusIn(
                List.of(AppointmentStatus.PENDING, AppointmentStatus.SCHEDULED));
        long totalServices = serviceRepository.count();

        return new DashboardStats(
                totalBookings,
                pendingBookings,
                activeBookings,
                completedBookings,
                revenuePipeline != null ? revenuePipeline : 0.0,
                pendingAppointments,
                totalServices
        );
    }
}
