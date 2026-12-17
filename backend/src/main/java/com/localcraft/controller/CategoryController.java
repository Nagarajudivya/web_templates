package com.localcraft.controller;

import com.localcraft.dto.response.ApiResponse;
import com.localcraft.dto.response.CategoryResponse;
import com.localcraft.dto.response.TemplateResponse;
import com.localcraft.service.CategoryService;
import com.localcraft.service.TemplateService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@Tag(name = "Business Categories", description = "Browse supported local business categories and their templates")
public class CategoryController {

    private final CategoryService categoryService;
    private final TemplateService templateService;

    public CategoryController(CategoryService categoryService, TemplateService templateService) {
        this.categoryService = categoryService;
        this.templateService = templateService;
    }

    @GetMapping
    @Operation(summary = "List all business categories", description = "Returns all active local business categories")
    public ResponseEntity<ApiResponse<List<CategoryResponse>>> getAllCategories() {
        List<CategoryResponse> categories = categoryService.getAllCategories();
        return ResponseEntity.ok(ApiResponse.success("Categories fetched successfully", categories));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get category by ID", description = "Returns a single business category by its numeric ID")
    public ResponseEntity<ApiResponse<CategoryResponse>> getCategoryById(@PathVariable Long id) {
        CategoryResponse category = categoryService.getCategoryById(id);
        return ResponseEntity.ok(ApiResponse.success("Category fetched successfully", category));
    }

    @GetMapping("/slug/{slug}")
    @Operation(summary = "Get category by slug", description = "Returns a single business category by its URL slug")
    public ResponseEntity<ApiResponse<CategoryResponse>> getCategoryBySlug(@PathVariable String slug) {
        CategoryResponse category = categoryService.getCategoryBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success("Category fetched successfully", category));
    }

    @GetMapping("/{categoryId}/templates")
    @Operation(summary = "Get templates by category ID", description = "Returns all active website templates belonging to the given category ID")
    public ResponseEntity<ApiResponse<List<TemplateResponse>>> getTemplatesByCategoryId(@PathVariable Long categoryId) {
        List<TemplateResponse> templates = templateService.getTemplatesByCategoryId(categoryId);
        return ResponseEntity.ok(ApiResponse.success("Category templates fetched successfully", templates));
    }
}
