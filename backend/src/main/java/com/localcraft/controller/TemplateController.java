package com.localcraft.controller;

import com.localcraft.dto.response.ApiResponse;
import com.localcraft.dto.response.TemplateResponse;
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
@RequestMapping("/api/templates")
@Tag(name = "Website Templates", description = "Browse website template designs by ID, slug, or category slug")
public class TemplateController {

    private final TemplateService templateService;

    public TemplateController(TemplateService templateService) {
        this.templateService = templateService;
    }

    @GetMapping
    @Operation(summary = "List all templates", description = "Returns all active website templates across all business categories")
    public ResponseEntity<ApiResponse<List<TemplateResponse>>> getAllTemplates() {
        List<TemplateResponse> templates = templateService.getAllTemplates();
        return ResponseEntity.ok(ApiResponse.success("Templates fetched successfully", templates));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get template by ID", description = "Returns a single website template by its numeric ID")
    public ResponseEntity<ApiResponse<TemplateResponse>> getTemplateById(@PathVariable Long id) {
        TemplateResponse template = templateService.getTemplateById(id);
        return ResponseEntity.ok(ApiResponse.success("Template fetched successfully", template));
    }

    @GetMapping("/slug/{slug}")
    @Operation(summary = "Get template by slug", description = "Returns a single website template by its URL slug")
    public ResponseEntity<ApiResponse<TemplateResponse>> getTemplateBySlug(@PathVariable String slug) {
        TemplateResponse template = templateService.getTemplateBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success("Template fetched successfully", template));
    }

    @GetMapping("/category/{categorySlug}")
    @Operation(summary = "Get templates by category slug", description = "Returns all active website templates belonging to the given category slug")
    public ResponseEntity<ApiResponse<List<TemplateResponse>>> getTemplatesByCategorySlug(@PathVariable String categorySlug) {
        List<TemplateResponse> templates = templateService.getTemplatesByCategorySlug(categorySlug);
        return ResponseEntity.ok(ApiResponse.success("Category templates fetched successfully", templates));
    }
}
