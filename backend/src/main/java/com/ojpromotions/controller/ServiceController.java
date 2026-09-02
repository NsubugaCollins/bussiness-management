package com.ojpromotions.controller;

import com.ojpromotions.entity.Service;
import com.ojpromotions.entity.ServiceCategory;
import com.ojpromotions.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for OJ PROMOTIONS Services Catalog.
 *
 * GET  /api/services           → All available services
 * GET  /api/services/{id}      → Single service by ID
 * GET  /api/services/category/{cat} → Services by category
 */
@RestController
@RequestMapping("/api/services")
@RequiredArgsConstructor
public class ServiceController {

    private final ServiceRepository serviceRepository;

    @GetMapping
    public ResponseEntity<List<Service>> getAllServices() {
        return ResponseEntity.ok(serviceRepository.findByAvailableTrue());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Service> getServiceById(@PathVariable Long id) {
        return serviceRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<Service>> getByCategory(@PathVariable ServiceCategory category) {
        return ResponseEntity.ok(serviceRepository.findByCategoryAndAvailableTrue(category));
    }

    @GetMapping("/popular")
    public ResponseEntity<List<Service>> getPopularServices() {
        return ResponseEntity.ok(serviceRepository.findByPopularTrue());
    }

    /** Admin: toggle service availability */
    @PatchMapping("/{id}/availability")
    public ResponseEntity<Service> toggleAvailability(@PathVariable Long id) {
        return serviceRepository.findById(id).map(service -> {
            service.setAvailable(!service.getAvailable());
            return ResponseEntity.ok(serviceRepository.save(service));
        }).orElse(ResponseEntity.notFound().build());
    }
}
