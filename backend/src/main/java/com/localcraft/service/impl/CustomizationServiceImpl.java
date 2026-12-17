package com.localcraft.service.impl;

import com.localcraft.dto.request.CustomizationRequestDto;
import com.localcraft.dto.response.CustomizationResponse;
import com.localcraft.exception.BadRequestException;
import com.localcraft.exception.ResourceNotFoundException;
import com.localcraft.model.CustomizationRequest;
import com.localcraft.model.Template;
import com.localcraft.repository.CustomizationRequestRepository;
import com.localcraft.repository.TemplateRepository;
import com.localcraft.service.CustomizationService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class CustomizationServiceImpl implements CustomizationService {

    private final CustomizationRequestRepository customizationRequestRepository;
    private final TemplateRepository templateRepository;

    public CustomizationServiceImpl(
            CustomizationRequestRepository customizationRequestRepository,
            TemplateRepository templateRepository) {
        this.customizationRequestRepository = customizationRequestRepository;
        this.templateRepository = templateRepository;
    }

    @Override
    @Transactional
    public CustomizationResponse submitCustomizationRequest(CustomizationRequestDto requestDto) {
        if (requestDto == null) {
            throw new BadRequestException("Customization request cannot be null");
        }

        Template selectedTemplate = null;
        if (requestDto.getSelectedTemplateId() != null) {
            selectedTemplate = templateRepository.findById(requestDto.getSelectedTemplateId())
                    .orElseThrow(() -> new BadRequestException(
                            "Selected template does not exist with id: " + requestDto.getSelectedTemplateId()));

            if (!selectedTemplate.isActive()) {
                throw new BadRequestException("Selected template is not active: " + selectedTemplate.getTemplateName());
            }
        }

        CustomizationRequest entity = new CustomizationRequest(
                null,
                requestDto.getCustomerName().trim(),
                requestDto.getEmail().trim(),
                requestDto.getPhoneNumber().trim(),
                requestDto.getBusinessName().trim(),
                requestDto.getBusinessCategory().trim(),
                selectedTemplate,
                requestDto.getRequirements().trim(),
                requestDto.getAdditionalMessage() != null ? requestDto.getAdditionalMessage().trim() : "",
                "NEW",
                Instant.now()
        );

        CustomizationRequest saved = customizationRequestRepository.save(entity);
        return CustomizationResponse.fromModel(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CustomizationResponse> getAllCustomizationRequests() {
        return customizationRequestRepository.findAllByOrderByIdAsc().stream()
                .map(CustomizationResponse::fromModel)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public CustomizationResponse getCustomizationRequestById(Long id) {
        if (id == null || id <= 0) {
            throw new BadRequestException("Customization request ID must be a positive number");
        }
        CustomizationRequest entity = customizationRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customization request not found with id: " + id));
        return CustomizationResponse.fromModel(entity);
    }
}
