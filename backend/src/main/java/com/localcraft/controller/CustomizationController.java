package com.localcraft.controller;

import com.localcraft.dto.request.CustomizationRequestDto;
import com.localcraft.dto.response.ApiResponse;
import com.localcraft.dto.response.CustomizationResponse;
import com.localcraft.service.CustomizationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/customization-requests")
@Tag(name = "Website Customization Requests", description = "Submit and manage customer website customization briefs")
public class CustomizationController {

    private final CustomizationService customizationService;

    public CustomizationController(CustomizationService customizationService) {
        this.customizationService = customizationService;
    }

    @PostMapping
    @Operation(summary = "Submit customization request", description = "Validates customer template customization brief and stores it temporarily in memory")
    public ResponseEntity<ApiResponse<CustomizationResponse>> submitRequest(
            @Valid @RequestBody CustomizationRequestDto requestDto) {
        CustomizationResponse created = customizationService.submitCustomizationRequest(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Customization request submitted successfully", created));
    }

    @GetMapping
    @Operation(summary = "List all customization requests", description = "Returns all stored website customization requests")
    public ResponseEntity<ApiResponse<List<CustomizationResponse>>> getAllRequests() {
        List<CustomizationResponse> requests = customizationService.getAllCustomizationRequests();
        return ResponseEntity.ok(ApiResponse.success("Customization requests fetched successfully", requests));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get customization request by ID", description = "Returns a single website customization request by its ID")
    public ResponseEntity<ApiResponse<CustomizationResponse>> getRequestById(@PathVariable Long id) {
        CustomizationResponse request = customizationService.getCustomizationRequestById(id);
        return ResponseEntity.ok(ApiResponse.success("Customization request fetched successfully", request));
    }
}
