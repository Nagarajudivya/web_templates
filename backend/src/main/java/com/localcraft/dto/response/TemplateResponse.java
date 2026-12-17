package com.localcraft.dto.response;

import com.localcraft.model.Template;

public class TemplateResponse {

    private Long id;
    private Long categoryId;
    private String templateName;
    private String slug;
    private String description;
    private String designStyle;
    private String thumbnailImageUrl;
    private String previewImageUrl;
    private String demoUrl;
    private boolean active;

    public static TemplateResponse fromModel(Template template) {
        TemplateResponse response = new TemplateResponse();
        response.setId(template.getId());
        response.setCategoryId(template.getCategoryId());
        response.setTemplateName(template.getTemplateName());
        response.setSlug(template.getSlug());
        response.setDescription(template.getDescription());
        response.setDesignStyle(template.getDesignStyle());
        response.setThumbnailImageUrl(template.getThumbnailImageUrl());
        response.setPreviewImageUrl(template.getPreviewImageUrl());
        response.setDemoUrl(template.getDemoUrl());
        response.setActive(template.isActive());
        return response;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public String getTemplateName() {
        return templateName;
    }

    public void setTemplateName(String templateName) {
        this.templateName = templateName;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getDesignStyle() {
        return designStyle;
    }

    public void setDesignStyle(String designStyle) {
        this.designStyle = designStyle;
    }

    public String getThumbnailImageUrl() {
        return thumbnailImageUrl;
    }

    public void setThumbnailImageUrl(String thumbnailImageUrl) {
        this.thumbnailImageUrl = thumbnailImageUrl;
    }

    public String getPreviewImageUrl() {
        return previewImageUrl;
    }

    public void setPreviewImageUrl(String previewImageUrl) {
        this.previewImageUrl = previewImageUrl;
    }

    public String getDemoUrl() {
        return demoUrl;
    }

    public void setDemoUrl(String demoUrl) {
        this.demoUrl = demoUrl;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}
