package com.ojpromotions.repository;

import com.ojpromotions.entity.Appointment;
import com.ojpromotions.entity.AppointmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    Optional<Appointment> findByReferenceId(String referenceId);

    List<Appointment> findByStatus(AppointmentStatus status);

    List<Appointment> findByEmailIgnoreCase(String email);

    long countByStatusIn(List<AppointmentStatus> statuses);
}
