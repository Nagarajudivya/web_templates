package com.localcraft.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class AppointmentRequest {

    @Schema(description = "Full name of the patient", example = "Sample Patient")
    @NotBlank(message = "Patient name cannot be empty")
    @Size(max = 120, message = "Patient name must not exceed 120 characters")
    private String patientName;

    @Schema(description = "Valid email address for confirmation", example = "patient@example.com")
    @NotBlank(message = "Email cannot be empty")
    @Email(message = "Please provide a valid email")
    private String email;

    @Schema(description = "Patient phone or WhatsApp number (10 to 15 digits)", example = "+91 98480 43210")
    @NotBlank(message = "Phone number cannot be empty")
    @Pattern(
            regexp = "^(?=(?:.*\\d){10,15}$)[+]?[0-9\\s()-]+$",
            message = "Please provide a valid phone number containing 10 to 15 digits"
    )
    private String phoneNumber;

    @Schema(description = "Requested dental service", example = "Teeth cleaning")
    @NotBlank(message = "Service required cannot be empty")
    @Size(max = 150, message = "Service required must not exceed 150 characters")
    private String serviceRequired;

    @Schema(description = "Preferred appointment date (today or future)", example = "2026-12-20")
    @NotNull(message = "Preferred appointment date is required")
    @FutureOrPresent(message = "Preferred appointment date must not be in the past")
    private LocalDate preferredDate;

    @Schema(description = "Preferred appointment time slot", example = "10:30 AM")
    @NotBlank(message = "Preferred appointment time cannot be empty")
    @Size(max = 50, message = "Preferred time must not exceed 50 characters")
    private String preferredTime;

    @Schema(description = "Optional notes or dental concern", example = "First visit near Dilsukhnagar Metro")
    @Size(max = 1000, message = "Message must not exceed 1000 characters")
    private String message;

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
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

    public String getServiceRequired() {
        return serviceRequired;
    }

    public void setServiceRequired(String serviceRequired) {
        this.serviceRequired = serviceRequired;
    }

    public LocalDate getPreferredDate() {
        return preferredDate;
    }

    public void setPreferredDate(LocalDate preferredDate) {
        this.preferredDate = preferredDate;
    }

    public String getPreferredTime() {
        return preferredTime;
    }

    public void setPreferredTime(String preferredTime) {
        this.preferredTime = preferredTime;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
