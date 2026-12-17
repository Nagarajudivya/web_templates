package com.localcraft.service.impl;

import com.localcraft.dto.request.AppointmentRequest;
import com.localcraft.dto.response.AppointmentResponse;
import com.localcraft.exception.BadRequestException;
import com.localcraft.exception.ResourceNotFoundException;
import com.localcraft.model.Appointment;
import com.localcraft.repository.AppointmentRepository;
import com.localcraft.service.AppointmentService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

@Service
public class AppointmentServiceImpl implements AppointmentService {

    private final AppointmentRepository appointmentRepository;

    public AppointmentServiceImpl(AppointmentRepository appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }

    @Override
    @Transactional
    public AppointmentResponse submitAppointment(AppointmentRequest request) {
        if (request == null) {
            throw new BadRequestException("Appointment request cannot be null");
        }
        if (request.getPreferredDate() != null && request.getPreferredDate().isBefore(LocalDate.now())) {
            throw new BadRequestException("Preferred appointment date must not be in the past");
        }

        Appointment appointment = new Appointment(
                null,
                request.getPatientName().trim(),
                request.getEmail().trim(),
                request.getPhoneNumber().trim(),
                request.getServiceRequired().trim(),
                request.getPreferredDate(),
                request.getPreferredTime().trim(),
                request.getMessage() != null ? request.getMessage().trim() : "",
                "PENDING",
                Instant.now()
        );

        Appointment saved = appointmentRepository.save(appointment);
        return AppointmentResponse.fromModel(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getAllAppointments() {
        return appointmentRepository.findAllByOrderByIdAsc().stream()
                .map(AppointmentResponse::fromModel)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public AppointmentResponse getAppointmentById(Long id) {
        if (id == null || id <= 0) {
            throw new BadRequestException("Appointment ID must be a positive number");
        }
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found with id: " + id));
        return AppointmentResponse.fromModel(appointment);
    }
}
