package com.localcraft;

import com.localcraft.controller.AppointmentController;
import com.localcraft.controller.CategoryController;
import com.localcraft.controller.ContactController;
import com.localcraft.controller.CustomizationController;
import com.localcraft.controller.TemplateController;
import com.localcraft.dto.response.AppointmentResponse;
import com.localcraft.dto.response.CategoryResponse;
import com.localcraft.dto.response.ContactResponse;
import com.localcraft.dto.response.CustomizationResponse;
import com.localcraft.dto.response.TemplateResponse;
import com.localcraft.exception.ResourceNotFoundException;
import com.localcraft.service.AppointmentService;
import com.localcraft.service.CategoryService;
import com.localcraft.service.ContactService;
import com.localcraft.service.CustomizationService;
import com.localcraft.service.TemplateService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(controllers = {
        CategoryController.class,
        TemplateController.class,
        AppointmentController.class,
        ContactController.class,
        CustomizationController.class
})
class ApiEndpointsIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private CategoryService categoryService;

    @MockBean
    private TemplateService templateService;

    @MockBean
    private AppointmentService appointmentService;

    @MockBean
    private ContactService contactService;

    @MockBean
    private CustomizationService customizationService;

    @Test
    void categoriesAndTemplatesEndpointsReturnStructuredResponses() throws Exception {
        CategoryResponse dental = new CategoryResponse();
        dental.setId(1L);
        dental.setName("Dental Clinics");
        dental.setSlug("dental-clinics");
        dental.setActive(true);

        TemplateResponse fresh = new TemplateResponse();
        fresh.setId(1L);
        fresh.setCategoryId(1L);
        fresh.setTemplateName("BrightSmile — Clean & Modern");
        fresh.setSlug("clinic-fresh");
        fresh.setDesignStyle("Clean & Modern");
        fresh.setActive(true);

        when(categoryService.getAllCategories()).thenReturn(List.of(dental));
        when(categoryService.getCategoryBySlug("dental-clinics")).thenReturn(dental);
        when(templateService.getTemplatesByCategoryId(1L)).thenReturn(List.of(fresh));
        when(templateService.getTemplateBySlug("clinic-fresh")).thenReturn(fresh);

        mockMvc.perform(get("/api/categories"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data[0].slug").value("dental-clinics"));

        mockMvc.perform(get("/api/categories/slug/dental-clinics"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.name").value("Dental Clinics"));

        mockMvc.perform(get("/api/categories/1/templates"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].slug").value("clinic-fresh"));

        mockMvc.perform(get("/api/templates/slug/clinic-fresh"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.designStyle").value("Clean & Modern"));
    }

    @Test
    void unknownResourceReturnsStructured404() throws Exception {
        when(categoryService.getCategoryById(9999L))
                .thenThrow(new ResourceNotFoundException("Category not found with id: 9999"));

        mockMvc.perform(get("/api/categories/9999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Category not found with id: 9999"));
    }

    @Test
    void appointmentValidationAndCreationWorkEndToEnd() throws Exception {
        AppointmentResponse created = new AppointmentResponse();
        created.setId(1L);
        created.setPatientName("Sample Patient");
        created.setStatus("PENDING");
        when(appointmentService.submitAppointment(any())).thenReturn(created);

        String futureDate = LocalDate.now().plusDays(3).toString();
        String validPayload = """
                {
                  "patientName": "Sample Patient",
                  "email": "patient@example.com",
                  "phoneNumber": "+91 98480 43210",
                  "serviceRequired": "Teeth cleaning",
                  "preferredDate": "%s",
                  "preferredTime": "10:30 AM",
                  "message": "Morning slot preferred"
                }
                """.formatted(futureDate);

        mockMvc.perform(post("/api/appointments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.patientName").value("Sample Patient"))
                .andExpect(jsonPath("$.data.status").value("PENDING"));

        String invalidPayload = """
                {
                  "patientName": "",
                  "email": "not-an-email",
                  "phoneNumber": "123",
                  "serviceRequired": "Checkup",
                  "preferredDate": "2020-01-01",
                  "preferredTime": ""
                }
                """;

        mockMvc.perform(post("/api/appointments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidPayload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Validation failed"))
                .andExpect(jsonPath("$.errors.email").exists())
                .andExpect(jsonPath("$.errors.phoneNumber").exists())
                .andExpect(jsonPath("$.errors.preferredDate").exists());
    }

    @Test
    void contactAndCustomizationEndpointsWork() throws Exception {
        ContactResponse contactResponse = new ContactResponse();
        contactResponse.setId(1L);
        contactResponse.setName("Sample Owner");
        when(contactService.submitEnquiry(any())).thenReturn(contactResponse);

        String contactPayload = """
                {
                  "name": "Sample Owner",
                  "email": "owner@example.com",
                  "phoneNumber": "+91 98480 11223",
                  "subject": "Template inquiry",
                  "message": "Interested in a dental website near Dilsukhnagar."
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(contactPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.name").value("Sample Owner"));

        CustomizationResponse customizationResponse = new CustomizationResponse();
        customizationResponse.setId(1L);
        customizationResponse.setSelectedTemplateId(1L);
        when(customizationService.submitCustomizationRequest(any())).thenReturn(customizationResponse);

        String customizationPayload = """
                {
                  "customerName": "Dr. Sample Rao",
                  "email": "rao@clinic.example",
                  "phoneNumber": "+91 98480 43210",
                  "businessName": "BrightSmile Dental",
                  "businessCategory": "Dental Clinics",
                  "selectedTemplateId": 1,
                  "requirements": "Custom clinic hours and Hyderabad address."
                }
                """;

        mockMvc.perform(post("/api/customization-requests")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(customizationPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.selectedTemplateId").value(1));
    }

    @Test
    void corsAllowsViteDevOrigins() throws Exception {
        mockMvc.perform(options("/api/categories")
                        .header("Origin", "http://localhost:5174")
                        .header("Access-Control-Request-Method", "GET"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:5174"));
    }
}
