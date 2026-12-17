# Backend Entities (`com.localcraft.model`)

All classes are JPA `@Entity` objects validated against Flyway schemas via `spring.jpa.hibernate.ddl-auto=validate`:

- **`Category.java` (`categories`):** `id`, `name`, `slug`, `description`, `imageUrl`, `active`, `createdAt`, `updatedAt`, `@OneToMany templates`.
- **`Template.java` (`templates`):** `id`, `@ManyToOne category` (`category_id`), `templateName` (`name`), `slug`, `description`, `designStyle`, `thumbnailImageUrl`, `previewImageUrl`, `demoUrl`, `active`, `createdAt`, `updatedAt`.
- **`Appointment.java` (`appointments`):** `id`, `patientName`, `email`, `phoneNumber` (`phone`), `serviceRequired` (`service`), `preferredDate`, `preferredTime`, `message`, `status`, `createdAt`, `updatedAt`.
- **`ContactMessage.java` (`contact_messages`):** `id`, `name`, `email`, `phoneNumber` (`phone`), `subject`, `message`, `status`, `createdAt`, `updatedAt`.
- **`CustomizationRequest.java` (`customization_requests`):** `id`, `customerName`, `email`, `phoneNumber` (`phone`), `businessName`, `businessCategory`, optional `@ManyToOne selectedTemplate` (`selected_template_id`), `requirements`, `additionalMessage`, `status`, `createdAt`, `updatedAt`.
