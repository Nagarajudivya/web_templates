package com.localcraft.repository;

import com.localcraft.model.Template;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TemplateRepository extends JpaRepository<Template, Long> {

    List<Template> findAllByActiveTrueOrderByIdAsc();

    Optional<Template> findBySlugIgnoreCase(String slug);

    List<Template> findByCategoryIdAndActiveTrueOrderByIdAsc(Long categoryId);
}
