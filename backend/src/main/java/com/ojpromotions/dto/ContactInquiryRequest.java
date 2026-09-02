package com.ojpromotions.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/** DTO for submitting a contact inquiry */
@Data
public class ContactInquiryRequest {

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Must be a valid email address")
    private String email;

    private String phone;
    private String serviceCategory;

    @NotBlank(message = "Message is required")
    private String message;
}
