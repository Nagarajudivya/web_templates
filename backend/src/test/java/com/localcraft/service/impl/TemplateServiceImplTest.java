package com.localcraft.service.impl;

import com.localcraft.dto.response.TemplateResponse;
import com.localcraft.exception.BadRequestException;
import com.localcraft.exception.ResourceNotFoundException;
import com.localcraft.model.Category;
import com.localcraft.model.Template;
import com.localcraft.repository.CategoryRepository;
import com.localcraft.repository.TemplateRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class TemplateServiceImplTest {

    @Mock
    private TemplateRepository templateRepository;

    @Mock
    private CategoryRepository categoryRepository;

    @InjectMocks
    private TemplateServiceImpl templateService;

    @Test
    void getTemplatesByCategorySlugReturnsMatchingTemplates() {
        Category dental = new Category(1L, "Dental Clinics", "dental-clinics", "Desc", "/img.jpg", true);
        Template t1 = new Template(
                1L, dental, "BrightSmile — Clean & Modern", "clinic-fresh", "Desc",
                "Clean & Modern", "/t1.jpg", "/templates/clinic-fresh", "/dental/clinic-fresh", true);
        when(categoryRepository.findBySlugIgnoreCase("dental-clinics")).thenReturn(Optional.of(dental));
        when(templateRepository.findByCategoryIdAndActiveTrueOrderByIdAsc(1L)).thenReturn(List.of(t1));

        List<TemplateResponse> result = templateService.getTemplatesByCategorySlug("dental-clinics");

        assertEquals(1, result.size());
        assertEquals(1L, result.get(0).getCategoryId());
        assertEquals("clinic-fresh", result.get(0).getSlug());
    }

    @Test
    void getTemplatesByCategoryIdThrowsNotFoundForMissingCategory() {
        when(categoryRepository.findById(88L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> templateService.getTemplatesByCategoryId(88L));
    }

    @Test
    void getTemplateByIdThrowsBadRequestForNonPositiveId() {
        assertThrows(BadRequestException.class, () -> templateService.getTemplateById(-1L));
    }

    @Test
    void getTemplateBySlugThrowsNotFoundWhenMissing() {
        when(templateRepository.findBySlugIgnoreCase("missing-template")).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> templateService.getTemplateBySlug("missing-template"));
    }
}
