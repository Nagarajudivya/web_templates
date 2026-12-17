package com.localcraft.service;

import com.localcraft.dto.request.ContactRequest;
import com.localcraft.dto.response.ContactResponse;

import java.util.List;

public interface ContactService {

    ContactResponse submitEnquiry(ContactRequest request);

    List<ContactResponse> getAllEnquiries();

    ContactResponse getEnquiryById(Long id);
}
