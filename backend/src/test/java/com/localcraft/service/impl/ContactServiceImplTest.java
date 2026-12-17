package com.localcraft.service.impl;

import com.localcraft.dto.request.ContactRequest;
import com.localcraft.dto.response.ContactResponse;
import com.localcraft.exception.BadRequestException;
import com.localcraft.exception.ResourceNotFoundException;
import com.localcraft.model.ContactMessage;
import com.localcraft.repository.ContactMessageRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Instant;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ContactServiceImplTest {

    @Mock
    private ContactMessageRepository contactMessageRepository;

    @InjectMocks
    private ContactServiceImpl contactService;

    @Test
    void submitEnquirySavesValidEnquiry() {
        ContactRequest req = new ContactRequest();
        req.setName("Clinic Owner");
        req.setEmail("owner@clinic.example");
        req.setPhoneNumber("+91 98480 11223");
        req.setSubject("Website setup");
        req.setMessage("Interested in BrightSmile template customization.");

        when(contactMessageRepository.save(any(ContactMessage.class))).thenAnswer(inv -> {
            ContactMessage saved = inv.getArgument(0);
            saved.setId(1L);
            saved.setCreatedAt(Instant.now());
            return saved;
        });

        ContactResponse res = contactService.submitEnquiry(req);

        assertEquals(1L, res.getId());
        assertEquals("NEW", res.getStatus());
        assertEquals("Clinic Owner", res.getName());
    }

    @Test
    void submitEnquiryThrowsBadRequestWhenNull() {
        assertThrows(BadRequestException.class, () -> contactService.submitEnquiry(null));
    }

    @Test
    void getEnquiryByIdThrowsNotFoundWhenMissing() {
        when(contactMessageRepository.findById(999L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> contactService.getEnquiryById(999L));
    }
}
