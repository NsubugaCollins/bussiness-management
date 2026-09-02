package com.ojpromotions.service;

import com.ojpromotions.dto.ContactInquiryRequest;
import com.ojpromotions.entity.ContactInquiry;
import com.ojpromotions.repository.ContactInquiryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
@RequiredArgsConstructor
public class ContactInquiryService {

    private final ContactInquiryRepository repository;

    @Transactional
    public ContactInquiry submit(ContactInquiryRequest request) {
        ContactInquiry inquiry = ContactInquiry.builder()
                .name(request.getName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .serviceCategory(request.getServiceCategory())
                .message(request.getMessage())
                .isRead(false)
                .build();
        return repository.save(inquiry);
    }

    public List<ContactInquiry> getAllInquiries() {
        return repository.findAll().stream()
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .toList();
    }

    @Transactional
    public void markAsRead(Long id) {
        repository.findById(id).ifPresent(inq -> {
            inq.setIsRead(true);
            repository.save(inq);
        });
    }
}
