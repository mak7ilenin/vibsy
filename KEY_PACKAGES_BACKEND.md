# Key packages — backend stack

This repo uses **Gradle** (Groovy `build.gradle`, not Kotlin DSL), **Java 21**, and **Spring Boot 4.x**. Versions for Spring-managed artifacts come from the Boot BOM via `io.spring.dependency-management`; do not hand-pin those unless you have a reason (CVE, compatibility).

**Baseline infra:** **PostgreSQL** with **PostGIS** (`postgis/postgis:16-3.4` in `compose.postgres.yaml`; `CREATE EXTENSION postgis` in Flyway).

---

## Application dependencies

| Coordinates | Role |
|-------------|------|
| `org.springframework.boot:spring-boot-starter-webmvc` | REST API, Jackson |
| `org.springframework.boot:spring-boot-starter-data-jpa` | Entities, repositories, transactions |
| `org.springframework.boot:spring-boot-starter-security` | Security filter chain, `PasswordEncoder`, etc. |
| `org.springframework.boot:spring-boot-starter-validation` | `jakarta.validation` on DTOs |
| `org.springframework.boot:spring-boot-starter-websocket` | WebSocket support (chat / realtime) |
| `org.springframework.boot:spring-boot-starter-flyway` | Flyway migrations (replaces ad-hoc `flyway-core` only) |
| `org.springframework.boot:spring-boot-starter-restclient` | `RestClient` / HTTP clients |
| `org.flywaydb:flyway-database-postgresql` | Flyway PostgreSQL support |
| `org.postgresql:postgresql` | JDBC driver (`runtimeOnly`) |
| `io.jsonwebtoken:jjwt-api`, `jjwt-impl`, `jjwt-jackson` | JWT after login (`jjwt-*` versions aligned outside BOM) |
| `org.springdoc:springdoc-openapi-starter-webmvc-ui` | OpenAPI + Swagger UI — pin a version compatible with your Boot line (this repo: `3.0.2`) |
| `org.projectlombok:lombok` | Optional boilerplate reduction (`compileOnly` + `annotationProcessor`) |

---

## Spatial data (matching / radius)

PostGIS runs **in the database**, not as a separate JVM “geo server.”

| Approach | Extra JVM deps | Notes |
|----------|------------------|--------|
| **Native SQL** | None | Store lat/lon (or geography) and use `ST_DWithin` / `ST_Distance` in `@Query(nativeQuery = true)`. Fits the MVP docs. |
| **Hibernate Spatial** | `org.hibernate.orm:hibernate-spatial` | Map geometry types in entities; more setup. |

---

## Test dependencies

| Coordinates | Role |
|-------------|------|
| `org.springframework.boot:spring-boot-starter-*-test` | Slice/integration tests per area (webmvc, security, jpa, flyway, websocket, restclient, data-jpa-test, etc.) |
| `org.springframework.boot:spring-boot-testcontainers` | Testcontainers integration with Spring Boot |
| `org.testcontainers:testcontainers-junit-jupiter` | JUnit 5 lifecycle for containers |
| `org.testcontainers:testcontainers-postgresql` | Postgres in tests |
| `org.junit.platform:junit-platform-launcher` | Test runtime (`testRuntimeOnly`) |

Use a **PostGIS-capable** image in tests if you assert geo SQL; otherwise plain Postgres is enough for many tests.

---

## Development-only

| Coordinates | Role |
|-------------|------|
| `org.springframework.boot:spring-boot-devtools` | Fast reload during local dev |
| `org.springframework.boot:spring-boot-docker-compose` | Starts `compose.postgres.yaml` with the app when configured (`application.properties`) |

---

## Intentionally out of scope for now

- Redis, message queues, Elasticsearch, `spring-cloud-*` — add only when needed.

---

## Reference: current `dependencies` block

The source of truth is `build.gradle` at the repo root; the block below mirrors it at time of writing.

```groovy
ext {
    jjwtVersion = '0.12.6'
}

dependencies {
    implementation 'org.springframework.boot:spring-boot-starter-data-jpa'
    implementation 'org.springframework.boot:spring-boot-starter-flyway'
    implementation 'org.springframework.boot:spring-boot-starter-restclient'
    implementation 'org.springframework.boot:spring-boot-starter-security'
    implementation "io.jsonwebtoken:jjwt-api:${jjwtVersion}"
    implementation 'org.springframework.boot:spring-boot-starter-webmvc'
    implementation 'org.springframework.boot:spring-boot-starter-websocket'
    implementation 'org.flywaydb:flyway-database-postgresql'
    implementation 'org.springdoc:springdoc-openapi-starter-webmvc-ui:3.0.2'
    implementation 'org.springframework.boot:spring-boot-starter-validation'
    compileOnly 'org.projectlombok:lombok'
    developmentOnly 'org.springframework.boot:spring-boot-devtools'
    developmentOnly 'org.springframework.boot:spring-boot-docker-compose'
    runtimeOnly 'org.postgresql:postgresql'
    runtimeOnly "io.jsonwebtoken:jjwt-impl:${jjwtVersion}"
    runtimeOnly "io.jsonwebtoken:jjwt-jackson:${jjwtVersion}"
    annotationProcessor 'org.projectlombok:lombok'
    testImplementation 'org.springframework.boot:spring-boot-starter-data-jpa-test'
    testImplementation 'org.springframework.boot:spring-boot-starter-flyway-test'
    testImplementation 'org.springframework.boot:spring-boot-starter-restclient-test'
    testImplementation 'org.springframework.boot:spring-boot-starter-security-test'
    testImplementation 'org.springframework.boot:spring-boot-starter-webmvc-test'
    testImplementation 'org.springframework.boot:spring-boot-starter-websocket-test'
    testImplementation 'org.springframework.boot:spring-boot-testcontainers'
    testImplementation 'org.testcontainers:testcontainers-junit-jupiter'
    testImplementation 'org.testcontainers:testcontainers-postgresql'
    testCompileOnly 'org.projectlombok:lombok'
    testRuntimeOnly 'org.junit.platform:junit-platform-launcher'
    testAnnotationProcessor 'org.projectlombok:lombok'
}
```

---

## Related docs

- [`REQUIREMENTS_AND_PLAN.md`](REQUIREMENTS_AND_PLAN.md) — requirements and implementation outline.
- [`DB_SCHEMA.md`](DB_SCHEMA.md) — database model (DBML).
- [Documentation index](README.md)
