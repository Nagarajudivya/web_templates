package com.localcraft.service.impl;

import com.localcraft.dto.response.CategoryResponse;
import com.localcraft.exception.BadRequestException;
import com.localcraft.exception.ResourceNotFoundException;
import com.localcraft.model.Category;
import com.localcraft.repository.CategoryRepository;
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
class CategoryServiceImplTest {

    @Mock
    private CategoryRepository categoryRepository;

    @InjectMocks
    private CategoryServiceImpl categoryService;

    @Test
    void getAllCategoriesReturnsActiveCategories() {
        Category active = new Category(1L, "Dental Clinics", "dental-clinics", "Desc", "/img.jpg", true);
        when(categoryRepository.findAllByActiveTrueOrderByIdAsc()).thenReturn(List.of(active));

        List<CategoryResponse> result = categoryService.getAllCategories();

        assertEquals(1, result.size());
        assertEquals("Dental Clinics", result.get(0).getName());
        assertEquals("dental-clinics", result.get(0).getSlug());
    }

    @Test
    void getCategoryByIdReturnsMatchingCategory() {
        Category category = new Category(1L, "Dental Clinics", "dental-clinics", "Desc", "/img.jpg", true);
        when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));

        CategoryResponse result = categoryService.getCategoryById(1L);

        assertEquals(1L, result.getId());
        assertEquals("Dental Clinics", result.getName());
    }

    @Test
    void getCategoryByIdThrowsBadRequestForInvalidId() {
        assertThrows(BadRequestException.class, () -> categoryService.getCategoryById(0L));
        assertThrows(BadRequestException.class, () -> categoryService.getCategoryById(-5L));
    }

    @Test
    void getCategoryByIdThrowsNotFoundWhenMissing() {
        when(categoryRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> categoryService.getCategoryById(99L));
    }

    @Test
    void getCategoryBySlugThrowsNotFoundWhenMissing() {
        when(categoryRepository.findBySlugIgnoreCase("unknown-slug")).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> categoryService.getCategoryBySlug("unknown-slug"));
    }
}
