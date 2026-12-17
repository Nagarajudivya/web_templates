package com.localcraft.service;

import com.localcraft.dto.response.TemplateResponse;

import java.util.List;

public interface TemplateService {

    List<TemplateResponse> getAllTemplates();

    TemplateResponse getTemplateById(Long id);

    TemplateResponse getTemplateBySlug(String slug);

    List<TemplateResponse> getTemplatesByCategoryId(Long categoryId);

    List<TemplateResponse> getTemplatesByCategorySlug(String categorySlug);
}
