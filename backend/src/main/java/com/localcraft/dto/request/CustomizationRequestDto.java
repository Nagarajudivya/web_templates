package com.localcraft.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public class CustomizationRequestDto {

    @Schema(description = "Customer full name", example = "Dr. Sample Rao")
    @NotBlank(message = "Customer name cannot be empty")
    @Size(max = 120, message = "Customer name must not exceed 120 characters")
    private String customerName;

    @Schema(description = "Customer email address", example = "doctor@brightsmile.example")
    @NotBlank(message = "Email cannot be empty")
    @Email(message = "Please provide a valid email")
    private String email;

    @Schema(description = "Phone or WhatsApp number (10 to 15 digits)", example = "+91 98480 43210")
    @NotBlank(message = "Phone number cannot be empty")
    @Pattern(
            regexp = "^(?=(?:.*\\d){10,15}$)[+]?[0-9\\s()-]+$",
            message = "Please provide a valid phone number containing 10 to 15 digits"
    )
    private String phoneNumber;

    @Schema(description = "Business or clinic name to brand the website", example = "BrightSmile Dental Care")
    @NotBlank(message = "Business name cannot be empty")
    @Size(max = 150, message = "Business name must not exceed 150 characters")
    private String businessName;

    @Schema(description = "Business industry category", example = "Dental Clinics")
    @NotBlank(message = "Business category cannot be empty")
    @Size(max = 100, message = "Business category must not exceed 100 characters")
    private String businessCategory;

    @Schema(description = "Optional ID of the chosen website template", example = "1", nullable = true)
    @Positive(message = "Selected template ID must be a positive number")
    private Long selectedTemplateId;

    @Schema(description = "Branding, colours, pages, or feature customization requirements", example = "Teal brand palette, Dilsukhnagar Metro Google Maps link, and 3 doctor profiles.")
    @NotBlank(message = "Requirements cannot be empty")
    @Size(min = 5, max = 2000, message = "Requirements must be between 5 and 2000 characters")
    private String requirements;

    @Schema(description = "Optional extra notes", example = "Need launch within 7 days.")
    @Size(max = 1000, message = "Additional message must not exceed 1000 characters")
    private String additionalMessage;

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
}
