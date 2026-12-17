package com.localcraft.dto.response;

import com.localcraft.model.Appointment;

import java.time.Instant;
import java.time.LocalDate;

public class AppointmentResponse {

    private Long id;
    private String patientName;
    private String email;
    private String phoneNumber;
    private String serviceRequired;
    private LocalDate preferredDate;
    private String preferredTime;
    private String message;
    private String status;
    private Instant createdAt;

    public static AppointmentResponse fromModel(Appointment appointment) {
        AppointmentResponse response = new AppointmentResponse();
        response.setId(appointment.getId());
        response.setPatientName(appointment.getPatientName());
        response.setEmail(appointment.getEmail());
        response.setPhoneNumber(appointment.getPhoneNumber());
        response.setServiceRequired(appointment.getServiceRequired());
        response.setPreferredDate(appointment.getPreferredDate());
        response.setPreferredTime(appointment.getPreferredTime());
        response.setMessage(appointment.getMessage());
        response.setStatus(appointment.getStatus());
        response.setCreatedAt(appointment.getCreatedAt());
        return response;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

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
