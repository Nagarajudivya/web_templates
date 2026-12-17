# `com.localcraft.model` — JPA Entities

## 1. Purpose
Defines `@Entity` classes mapped to Flyway-managed PostgreSQL tables with `@PrePersist` and `@PreUpdate` timestamp lifecycle hooks (`createdAt`, `updatedAt`).

## 2. Files & Table Mapping
- `Category.java` → `categories` (`@OneToMany` templates)
- `Template.java` → `templates` (`@ManyToOne` optional=false `category_id` FK)
- `Appointment.java` → `appointments`
- `ContactMessage.java` → `contact_messages`
- `CustomizationRequest.java` → `customization_requests` (`@ManyToOne` nullable `selected_template_id` FK)

## 3. Related Packages
- [../repository/README.md](../repository/README.md) · [../dto/README.md](../dto/README.md)
