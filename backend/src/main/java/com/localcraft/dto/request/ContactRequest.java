package com.localcraft.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class ContactRequest {

    @Schema(description = "Customer full name", example = "Sample Business Owner")
    @NotBlank(message = "Name cannot be empty")
    @Size(max = 120, message = "Name must not exceed 120 characters")
    private String name;

    @Schema(description = "Customer email address", example = "owner@clinic.example")
    @NotBlank(message = "Email cannot be empty")
    @Email(message = "Please provide a valid email")
    private String email;

    @Schema(description = "Contact phone number (10 to 15 digits)", example = "+91 98480 00000")
    @NotBlank(message = "Phone number cannot be empty")
    @Pattern(
            regexp = "^(?=(?:.*\\d){10,15}$)[+]?[0-9\\s()-]+$",
            message = "Please provide a valid phone number containing 10 to 15 digits"
    )
    private String phoneNumber;

    @Schema(description = "Enquiry subject line", example = "Pricing question for Dental Clinic template")
    @NotBlank(message = "Subject cannot be empty")
    @Size(max = 200, message = "Subject must not exceed 200 characters")
    private String subject;

    @Schema(description = "Detailed enquiry message", example = "Would like to know timeline and hosting details for our clinic in Dilsukhnagar.")
    @NotBlank(message = "Message cannot be empty")
    @Size(min = 5, max = 2000, message = "Message must be between 5 and 2000 characters")
    private String message;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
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

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
