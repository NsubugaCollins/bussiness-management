package com.ojpromotions.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Represents a service offered by OJ PROMOTIONS.
 * Maps to the `services` table in the OJPromotions database.
 */
@Entity
@Table(name = "services")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Service {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, length = 200)
    private String name;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private ServiceCategory category;

    @Column(name = "category_name", nullable = false, length = 100)
    private String categoryName;

    @Column(name = "icon_name", length = 50)
    private String iconName;

    @Column(name = "short_desc", nullable = false, length = 500)
    private String shortDesc;

    @Column(name = "full_desc", columnDefinition = "TEXT")
    private String fullDesc;

    /**
     * Pipe-separated list of features: "Feature1|Feature2|Feature3"
     */
    @Column(columnDefinition = "TEXT")
    private String features;

    @Column(name = "price_starting", nullable = false)
    private Double priceStarting;

    @Column(length = 100)
    private String unit;

    @Column(length = 500)
    private String image;

    @Builder.Default
    @Column(name = "is_popular")
    private Boolean popular = false;

    @Column(length = 100)
    private String badge;

    @Builder.Default
    @Column(name = "is_available")
    private Boolean available = true;
}
