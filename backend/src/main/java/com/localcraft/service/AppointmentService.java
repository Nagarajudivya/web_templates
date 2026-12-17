package com.localcraft.service;

import com.localcraft.dto.request.AppointmentRequest;
import com.localcraft.dto.response.AppointmentResponse;

import java.util.List;

public interface AppointmentService {

    AppointmentResponse submitAppointment(AppointmentRequest request);

    List<AppointmentResponse> getAllAppointments();

    AppointmentResponse getAppointmentById(Long id);
}
