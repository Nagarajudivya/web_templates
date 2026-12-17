package com.localcraft.service.impl;

import com.localcraft.dto.request.AppointmentRequest;
import com.localcraft.dto.response.AppointmentResponse;
import com.localcraft.exception.BadRequestException;
import com.localcraft.exception.ResourceNotFoundException;
import com.localcraft.model.Appointment;
import com.localcraft.repository.AppointmentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Instant;
import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AppointmentServiceImplTest {

    @Mock
    private AppointmentRepository appointmentRepository;

    @InjectMocks
    private AppointmentServiceImpl appointmentService;

    @Test
    void submitAppointmentStoresValidRequestAndReturnsPendingStatus() {
        AppointmentRequest req = new AppointmentRequest();
        req.setPatientName("Sample Patient");
        req.setEmail("sample@example.com");
        req.setPhoneNumber("+91 98480 43210");
        req.setServiceRequired("Teeth cleaning");
        req.setPreferredDate(LocalDate.now().plusDays(2));
        req.setPreferredTime("11:00 AM");
        req.setMessage("Near Dilsukhnagar Metro");

        when(appointmentRepository.save(any(Appointment.class))).thenAnswer(inv -> {
            Appointment a = inv.getArgument(0);
            a.setId(1L);
            a.setCreatedAt(Instant.now());
            return a;
        });

        AppointmentResponse res = appointmentService.submitAppointment(req);

        assertEquals(1L, res.getId());
        assertEquals("Sample Patient", res.getPatientName());
        assertEquals("PENDING", res.getStatus());
    }

    @Test
    void submitAppointmentRejectsPastDate() {
        AppointmentRequest req = new AppointmentRequest();
        req.setPatientName("Sample Patient");
        req.setEmail("sample@example.com");
        req.setPhoneNumber("+91 98480 43210");
        req.setServiceRequired("Check-up");
        req.setPreferredDate(LocalDate.now().minusDays(1));
        req.setPreferredTime("10:00 AM");

        assertThrows(BadRequestException.class, () -> appointmentService.submitAppointment(req));
    }

    @Test
    void getAppointmentByIdThrowsNotFoundWhenMissing() {
        when(appointmentRepository.findById(404L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> appointmentService.getAppointmentById(404L));
    }
}
