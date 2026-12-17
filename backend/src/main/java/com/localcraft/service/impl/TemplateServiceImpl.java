package com.localcraft.service.impl;

import com.localcraft.dto.response.TemplateResponse;
import com.localcraft.exception.BadRequestException;
import com.localcraft.exception.ResourceNotFoundException;
import com.localcraft.model.Category;
import com.localcraft.model.Template;
import com.localcraft.repository.CategoryRepository;
import com.localcraft.repository.TemplateRepository;
import com.localcraft.service.TemplateService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class TemplateServiceImpl implements TemplateService {

    private final TemplateRepository templateRepository;
    private final CategoryRepository categoryRepository;

    public TemplateServiceImpl(TemplateRepository templateRepository, CategoryRepository categoryRepository) {
        this.templateRepository = templateRepository;
        this.categoryRepository = categoryRepository;
    }

    @Override
    public List<TemplateResponse> getAllTemplates() {
        return templateRepository.findAllByActiveTrueOrderByIdAsc().stream()
                .map(TemplateResponse::fromModel)
                .toList();
    }

    @Override
    public TemplateResponse getTemplateById(Long id) {
        if (id == null || id <= 0) {
            throw new BadRequestException("Template ID must be a positive number");
        }
        Template template = templateRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Template not found with id: " + id));
        return TemplateResponse.fromModel(template);
    }

    @Override
    public TemplateResponse getTemplateBySlug(String slug) {
        if (slug == null || slug.isBlank()) {
            throw new BadRequestException("Template slug cannot be empty");
        }
        Template template = templateRepository.findBySlugIgnoreCase(slug.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Template not found with slug: " + slug));
        return TemplateResponse.fromModel(template);
    }

    @Override
    public List<TemplateResponse> getTemplatesByCategoryId(Long categoryId) {
        if (categoryId == null || categoryId <= 0) {
            throw new BadRequestException("Category ID must be a positive number");
        }
        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + categoryId));
        return templateRepository.findByCategoryIdAndActiveTrueOrderByIdAsc(category.getId()).stream()
                .map(TemplateResponse::fromModel)
                .toList();
    }

    @Override
    public List<TemplateResponse> getTemplatesByCategorySlug(String categorySlug) {
        if (categorySlug == null || categorySlug.isBlank()) {
            throw new BadRequestException("Category slug cannot be empty");
        }
        Category category = categoryRepository.findBySlugIgnoreCase(categorySlug.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with slug: " + categorySlug));
        return templateRepository.findByCategoryIdAndActiveTrueOrderByIdAsc(category.getId()).stream()
                .map(TemplateResponse::fromModel)
                .toList();
    }
}
