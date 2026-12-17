package com.localcraft.repository;

import com.localcraft.model.CustomizationRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CustomizationRequestRepository extends JpaRepository<CustomizationRequest, Long> {

    List<CustomizationRequest> findAllByOrderByIdAsc();
}
