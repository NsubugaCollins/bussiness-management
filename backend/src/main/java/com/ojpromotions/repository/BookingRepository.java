package com.ojpromotions.repository;

import com.ojpromotions.entity.Booking;
import com.ojpromotions.entity.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    Optional<Booking> findByReferenceId(String referenceId);

    Optional<Booking> findByEmail(String email);

    List<Booking> findByStatus(BookingStatus status);

    List<Booking> findByCustomerNameContainingIgnoreCase(String name);

    /** For the admin dashboard — count bookings by status */
    long countByStatus(BookingStatus status);

    /** Sum estimated cost for all non-cancelled bookings */
    @Query("SELECT COALESCE(SUM(b.estimatedCost), 0) FROM Booking b WHERE b.status <> 'CANCELLED'")
    Double sumRevenuePipeline();

    /** Find by referenceId OR email (for the booking tracker) */
    @Query("SELECT b FROM Booking b WHERE UPPER(b.referenceId) = UPPER(:query) OR LOWER(b.email) = LOWER(:query)")
    Optional<Booking> findByReferenceIdOrEmail(String query);
}
