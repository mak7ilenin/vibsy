# Match-Me (Web)

**Java version:** **21** — enforced by the Gradle toolchain in [`server/build.gradle`](server/build.gradle) (`java.toolchain.languageVersion`).

## Documentation

| Document                                               | Contents                                                                                      |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| [`REQUIREMENTS_AND_PLAN.md`](REQUIREMENTS_AND_PLAN.md) | Original brief, **implementation outline** (features, endpoints, user stories), deliverables. |
| [`DB_SCHEMA.md`](DB_SCHEMA.md)                         | Database structure in **DBML** (tables, indexes, refs).                                       |
| [`KEY_PACKAGES_BACKEND.md`](KEY_PACKAGES_BACKEND.md)   | Backend **Gradle / Spring Boot** dependencies and roles.                                      |

**Suggested read order:** requirements → schema → packages (or packages first if you are only setting up the JVM stack).

---

## Prerequisites

- **JDK 21** (Gradle uses the toolchain from `server/build.gradle`).
- **Docker** — the app uses Spring Boot’s Docker Compose integration to run PostgreSQL (PostGIS) from `server/compose.postgres.yaml` when you start the server.

---

## Start the backend

All commands below assume your shell’s working directory is **`server/`** (where `gradlew` and `compose.postgres.yaml` live).

1. **Start Docker** (Docker Desktop or the daemon on Linux).

2. **Run the application:**

   ```bash
   cd server
   ./gradlew bootRun
   ```

   On Windows:

   ```bat
   cd server
   gradlew.bat bootRun
   ```

3. **Wait for** a log line like `Tomcat started on port 8080` and `Started WebApplication in … seconds`.

4. **Open** the API base URL: [http://localhost:8080](http://localhost:8080).  
   API docs (SpringDoc): [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html) (path may vary slightly with your SpringDoc version).

Spring Boot starts the Postgres container from `compose.postgres.yaml`, applies **Flyway** migrations, then serves the app. When you stop the process (Ctrl+C), the configured lifecycle can stop the compose services as well.

### Run tests

```bash
cd server
./gradlew test
```

### Build a runnable JAR

```bash
cd server
./gradlew bootJar
java -jar build/libs/app.jar
```

(Run the JAR from `server/` so `compose.postgres.yaml` resolves the same way, or set `spring.docker.compose.file` to an absolute path.)

---

## Configuration notes

- Database URL and credentials are in `server/src/main/resources/application.properties` and match `compose.postgres.yaml` (`mydatabase` / `myuser` / `secret`).
- Until you add custom security for the match-me flows, Spring Security may log a **generated development password**; replace that with your JWT/login setup per `REQUIREMENTS_AND_PLAN.md`.

---

## Seed and drop test data

The project includes scripts to populate the database with fictitious users for testing and review purposes.

### Prerequisites

From the project root, install the required package once:

```bash
npm install pg
```

### Seed 100 users

Make sure the backend is running first, then:

```bash
node scripts/seed.js
```

This creates 100 fake users with completed profiles and bios, spread across cities with varied matching preferences and interests.

### Drop seed users

```bash
node scripts/drop.js
```

This removes users created by the seed script. Run `node scripts/seed.js` again to reload.

---

## Matching Algorithm

Users are recommended based on a scoring system that compares biographical data points between profiles.

### Filters (must all pass before scoring)
- **Profile completed** - only users with fully completed profiles are recommended
- **Location radius** - both users must be within each other's specified radius
- **Gender preference** - `looking_for` must match the other user's gender both ways
- **Age range** - each user's age must fall within the other's preferred age range

### Scoring (max 80 points)
| Data point | Points |
|---|---|
| Relationship type match | 20 |
| Vibe match | 15 |
| Activity level match | 10 |
| Sleep schedule match | 5 |
| Smoking compatibility | 5 |
| Drinking compatibility | 5 |
| Shared interests (10 per shared, max 20) | 20 |

Users are ranked by score, highest first. A maximum of 10 recommendations are returned at a time. Already connected, pending and dismissed users are excluded.