package com.localcraft.dto.response;

import com.localcraft.model.CustomizationRequest;

import java.time.Instant;

public class CustomizationResponse {

    private Long id;
    private String customerName;
    private String email;
    private String phoneNumber;
    private String businessName;
    private String businessCategory;
    private Long selectedTemplateId;
    private String requirements;
    private String additionalMessage;
    private String status;
    private Instant createdAt;

    public static CustomizationResponse fromModel(CustomizationRequest request) {
        CustomizationResponse response = new CustomizationResponse();
        response.setId(request.getId());
        response.setCustomerName(request.getCustomerName());
        response.setEmail(request.getEmail());
        response.setPhoneNumber(request.getPhoneNumber());
        response.setBusinessName(request.getBusinessName());
        response.setBusinessCategory(request.getBusinessCategory());
        response.setSelectedTemplateId(request.getSelectedTemplateId());
        response.setRequirements(request.getRequirements());
        response.setAdditionalMessage(request.getAdditionalMessage());
        response.setStatus(request.getStatus());
        response.setCreatedAt(request.getCreatedAt());
        return response;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getBusinessName() {
        return businessName;
    }

    public void setBusinessName(String businessName) {
        this.businessName = businessName;
    }

    public String getBusinessCategory() {
        return businessCategory;
    }

    public void setBusinessCategory(String businessCategory) {
        this.businessCategory = businessCategory;
    }

    public Long getSelectedTemplateId() {
        return selectedTemplateId;
    }

    public void setSelectedTemplateId(Long selectedTemplateId) {
        this.selectedTemplateId = selectedTemplateId;
    }

    public String getRequirements() {
        return requirements;
    }

    public void setRequirements(String requirements) {
        this.requirements = requirements;
    }

    public String getAdditionalMessage() {
        return additionalMessage;
    }

    public void setAdditionalMessage(String additionalMessage) {
        this.additionalMessage = additionalMessage;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }
}
