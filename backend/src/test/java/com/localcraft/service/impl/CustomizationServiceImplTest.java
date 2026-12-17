package com.localcraft.service.impl;

import com.localcraft.dto.request.CustomizationRequestDto;
import com.localcraft.dto.response.CustomizationResponse;
import com.localcraft.exception.BadRequestException;
import com.localcraft.exception.ResourceNotFoundException;
import com.localcraft.model.Category;
import com.localcraft.model.CustomizationRequest;
import com.localcraft.model.Template;
import com.localcraft.repository.CustomizationRequestRepository;
import com.localcraft.repository.TemplateRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Instant;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CustomizationServiceImplTest {

    @Mock
    private CustomizationRequestRepository customizationRequestRepository;

    @Mock
    private TemplateRepository templateRepository;

    @InjectMocks
    private CustomizationServiceImpl customizationService;

    @Test
    void submitCustomizationRequestSucceedsForValidActiveTemplate() {
        Category dental = new Category(1L, "Dental Clinics", "dental-clinics", "Desc", "/img.jpg", true);
        Template activeTemplate = new Template(
                1L, dental, "BrightSmile — Clean & Modern", "clinic-fresh", "Desc",
                "Clean & Modern", "/t.jpg", "/templates/clinic-fresh", "/dental/clinic-fresh", true);
        when(templateRepository.findById(1L)).thenReturn(Optional.of(activeTemplate));
        when(customizationRequestRepository.save(any(CustomizationRequest.class))).thenAnswer(inv -> {
            CustomizationRequest req = inv.getArgument(0);
            req.setId(10L);
            req.setCreatedAt(Instant.now());
            return req;
        });

        CustomizationRequestDto dto = new CustomizationRequestDto();
        dto.setCustomerName("Dr. Sample");
        dto.setEmail("sample@dental.example");
        dto.setPhoneNumber("+91 98480 43210");
        dto.setBusinessName("Dilsukhnagar Smile Care");
        dto.setBusinessCategory("Dental Clinics");
        dto.setSelectedTemplateId(1L);
        dto.setRequirements("Custom logo, clinic photos, and Dilsukhnagar Metro map link.");
        dto.setAdditionalMessage("Urgent launch.");

        CustomizationResponse res = customizationService.submitCustomizationRequest(dto);

        assertEquals(10L, res.getId());
        assertEquals(1L, res.getSelectedTemplateId());
        assertEquals("NEW", res.getStatus());
    }

    @Test
    void submitCustomizationRequestAllowsOptionalNullTemplateId() {
        when(customizationRequestRepository.save(any(CustomizationRequest.class))).thenAnswer(inv -> {
            CustomizationRequest req = inv.getArgument(0);
            req.setId(11L);
            req.setCreatedAt(Instant.now());
            return req;
        });

        CustomizationRequestDto dto = new CustomizationRequestDto();
        dto.setCustomerName("Dr. Sample");
        dto.setEmail("sample@dental.example");
        dto.setPhoneNumber("+91 98480 43210");
        dto.setBusinessName("Custom Clinic");
        dto.setBusinessCategory("Dental Clinics");
        dto.setSelectedTemplateId(null);
        dto.setRequirements("Custom layout without pre-selected template.");

        CustomizationResponse res = customizationService.submitCustomizationRequest(dto);

        assertEquals(11L, res.getId());
        assertNull(res.getSelectedTemplateId());
    }

    @Test
    void submitCustomizationRequestRejectsInvalidTemplateId() {
        when(templateRepository.findById(9999L)).thenReturn(Optional.empty());

        CustomizationRequestDto dto = new CustomizationRequestDto();
        dto.setCustomerName("Dr. Sample");
        dto.setEmail("sample@dental.example");
        dto.setPhoneNumber("+91 98480 43210");
        dto.setBusinessName("Test Clinic");
        dto.setBusinessCategory("Dental Clinics");
        dto.setSelectedTemplateId(9999L);
        dto.setRequirements("Need custom palette.");

        assertThrows(BadRequestException.class, () -> customizationService.submitCustomizationRequest(dto));
    }

    @Test
    void getCustomizationRequestByIdThrowsNotFoundWhenMissing() {
        when(customizationRequestRepository.findById(55L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> customizationService.getCustomizationRequestById(55L));
    }
}
