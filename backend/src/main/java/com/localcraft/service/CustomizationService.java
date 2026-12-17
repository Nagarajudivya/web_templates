package com.localcraft.service;

import com.localcraft.dto.request.CustomizationRequestDto;
import com.localcraft.dto.response.CustomizationResponse;

import java.util.List;

public interface CustomizationService {

    CustomizationResponse submitCustomizationRequest(CustomizationRequestDto requestDto);

    List<CustomizationResponse> getAllCustomizationRequests();

    CustomizationResponse getCustomizationRequestById(Long id);
}
