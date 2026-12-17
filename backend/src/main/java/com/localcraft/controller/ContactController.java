package com.localcraft.controller;

import com.localcraft.dto.request.ContactRequest;
import com.localcraft.dto.response.ApiResponse;
import com.localcraft.dto.response.ContactResponse;
import com.localcraft.service.ContactService;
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
@RequestMapping("/api/contact")
@Tag(name = "Contact Enquiries", description = "Submit and retrieve general customer enquiries")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @PostMapping
    @Operation(summary = "Submit contact enquiry", description = "Validates general customer enquiry and stores it temporarily in memory")
    public ResponseEntity<ApiResponse<ContactResponse>> submitContact(@Valid @RequestBody ContactRequest request) {
        ContactResponse created = contactService.submitEnquiry(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Contact enquiry submitted successfully", created));
    }

    @GetMapping
    @Operation(summary = "List all contact enquiries", description = "Returns all stored contact enquiries")
    public ResponseEntity<ApiResponse<List<ContactResponse>>> getAllEnquiries() {
        List<ContactResponse> enquiries = contactService.getAllEnquiries();
        return ResponseEntity.ok(ApiResponse.success("Contact enquiries fetched successfully", enquiries));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get contact enquiry by ID", description = "Returns a single contact enquiry by its ID")
    public ResponseEntity<ApiResponse<ContactResponse>> getEnquiryById(@PathVariable Long id) {
        ContactResponse enquiry = contactService.getEnquiryById(id);
        return ResponseEntity.ok(ApiResponse.success("Contact enquiry fetched successfully", enquiry));
    }
}
