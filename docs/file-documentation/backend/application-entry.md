# Backend Application Entry (`LocalCraftApplication.java` & `pom.xml`)

## 1. `backend/pom.xml`
- **File Path:** `backend/pom.xml`
- **Purpose:** Defines Maven build coordinates, Java runtime version, Spring Boot parent, and dependencies.
- **Configured Versions:**
  - Parent: `org.springframework.boot:spring-boot-starter-parent:3.2.0`
  - Group / Artifact: `com.localcraft:localcraft-backend:0.0.1-SNAPSHOT`
  - `<java.version>`: `17` (matches host OpenJDK `17.0.21.1`)
  - `<springdoc.version>`: `2.2.0`
  - `<maven-jar-plugin.version>`: `3.4.2`
- **Dependencies:** `spring-boot-starter-web`, `spring-boot-starter-validation`, `springdoc-openapi-starter-webmvc-ui`, `spring-boot-starter-test` (`test` scope).
- **Intentionally Omitted (For Now):** `spring-boot-starter-data-jpa`, `postgresql`, H2, Spring Security/JWT.

## 2. `LocalCraftApplication.java`
- **File Path:** `backend/src/main/java/com/localcraft/LocalCraftApplication.java`
- **Purpose:** Main class annotated with `@SpringBootApplication`.
- **Entry Method:** `main(String[] args)` calls `SpringApplication.run(LocalCraftApplication.class, args)`, starting embedded Tomcat on port `8080`.
- **Safe Modification:** Keep `LocalCraftApplication` in root package `com.localcraft` so component scanning covers all subpackages cleanly.
