package com.ojpromotions.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

/** Summary statistics for the Admin Dashboard */
@Data
@AllArgsConstructor
public class DashboardStats {
    private long totalBookings;
    private long pendingBookings;
    private long activeBookings;
    private long completedBookings;
    private Double revenuePipeline;
    private long pendingAppointments;
    private long totalServices;
}
