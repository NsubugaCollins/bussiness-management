package com.ojpromotions.repository;

import com.ojpromotions.entity.Service;
import com.ojpromotions.entity.ServiceCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ServiceRepository extends JpaRepository<Service, Long> {

    List<Service> findByCategory(ServiceCategory category);

    List<Service> findByAvailableTrue();

    List<Service> findByCategoryAndAvailableTrue(ServiceCategory category);

    List<Service> findByPopularTrue();
}
