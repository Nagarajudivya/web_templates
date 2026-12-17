package com.localcraft.service.impl;

import com.localcraft.dto.request.ContactRequest;
import com.localcraft.dto.response.ContactResponse;
import com.localcraft.exception.BadRequestException;
import com.localcraft.exception.ResourceNotFoundException;
import com.localcraft.model.ContactMessage;
import com.localcraft.repository.ContactMessageRepository;
import com.localcraft.service.ContactService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class ContactServiceImpl implements ContactService {

    private final ContactMessageRepository contactMessageRepository;

    public ContactServiceImpl(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    @Override
    @Transactional
    public ContactResponse submitEnquiry(ContactRequest request) {
        if (request == null) {
            throw new BadRequestException("Contact request cannot be null");
        }

        ContactMessage message = new ContactMessage(
                null,
                request.getName().trim(),
                request.getEmail().trim(),
                request.getPhoneNumber().trim(),
                request.getSubject().trim(),
                request.getMessage().trim(),
                "NEW",
                Instant.now()
        );

        ContactMessage saved = contactMessageRepository.save(message);
        return ContactResponse.fromModel(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ContactResponse> getAllEnquiries() {
        return contactMessageRepository.findAllByOrderByIdAsc().stream()
                .map(ContactResponse::fromModel)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public ContactResponse getEnquiryById(Long id) {
        if (id == null || id <= 0) {
            throw new BadRequestException("Contact enquiry ID must be a positive number");
        }
        ContactMessage message = contactMessageRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contact enquiry not found with id: " + id));
        return ContactResponse.fromModel(message);
    }
}
