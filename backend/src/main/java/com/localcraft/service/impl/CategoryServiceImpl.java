package com.localcraft.service.impl;

import com.localcraft.dto.response.CategoryResponse;
import com.localcraft.exception.BadRequestException;
import com.localcraft.exception.ResourceNotFoundException;
import com.localcraft.model.Category;
import com.localcraft.repository.CategoryRepository;
import com.localcraft.service.CategoryService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Override
    public List<CategoryResponse> getAllCategories() {
        return categoryRepository.findAllByActiveTrueOrderByIdAsc().stream()
                .map(CategoryResponse::fromModel)
                .toList();
    }

    @Override
    public CategoryResponse getCategoryById(Long id) {
        if (id == null || id <= 0) {
            throw new BadRequestException("Category ID must be a positive number");
        }
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));
        return CategoryResponse.fromModel(category);
    }

    @Override
    public CategoryResponse getCategoryBySlug(String slug) {
        if (slug == null || slug.isBlank()) {
            throw new BadRequestException("Category slug cannot be empty");
        }
        Category category = categoryRepository.findBySlugIgnoreCase(slug.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with slug: " + slug));
        return CategoryResponse.fromModel(category);
    }
}
