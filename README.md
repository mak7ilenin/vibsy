# Vibsy - Match-Me (Web)

Vibsy is a dating and connection platform that matches people based on personality, lifestyle and interests. Users complete a profile, get matched with compatible people nearby, connect and chat in real time.

## Tech Stack

- **Backend:** Java 21, Spring Boot, Spring Data JPA, Spring Security, STOMP WebSocket, Flyway
- **Database:** PostgreSQL with PostGIS for proximity-based location filtering
- **Frontend:** React, TypeScript, Vite

---

## Requirements

- Docker for the Docker setup
- Java 21 and Node.js 18+ for manual setup
- PostgreSQL locally only if you are not using Docker

---

## Quick Start

### 1. Development Docker

Use this when developing locally and opening the app on the same machine.

From the project root:

```bash
docker compose -f compose.dev.yaml up --build
```

Open:

```txt
http://localhost:5173
```

Useful URLs:

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend: [http://localhost:8080](http://localhost:8080)
- Swagger: [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

This starts the Vite frontend, Spring Boot backend, and PostgreSQL/PostGIS database together.

### 2. Production-Like Docker

Use this when you want to test the built app locally.

First create `.env.prod` from `.env.prod.example`.

`.env.prod` should contain:

```env
POSTGRES_DB=mydatabase
POSTGRES_USER=myuser
POSTGRES_PASSWORD=change-me
APP_JWT_SECRET=replace-with-real-base64-secret
VITE_API_URL=/api
VITE_WS_URL=/ws
APP_ALLOWED_ORIGINS=http://localhost:5173,http://localhost,https://*.ngrok-free.dev
```

Then run:

```bash
docker compose -f compose.prod.yaml --env-file .env.prod up --build
```

Open:

```txt
http://localhost
```

In this mode, nginx serves the frontend and forwards:

- `/api` to the backend
- `/ws` to the WebSocket endpoint

### 3. Share With Ngrok

Use this when you want to share the app with people.

For ngrok sharing, `.env.prod` must use:

```env
VITE_API_URL=/api
VITE_WS_URL=/ws
APP_ALLOWED_ORIGINS=http://localhost:5173,http://localhost,https://*.ngrok-free.dev
```

Start production-like Docker:

```bash
docker compose -f compose.prod.yaml --env-file .env.prod up --build
```

In another terminal:

```bash
ngrok http 80
```

Send the HTTPS ngrok URL to reviewers.

This is recommended because nginx serves the frontend and forwards `/api` and `/ws` to the backend through the same ngrok URL.

Do not use `VITE_API_URL=http://localhost:8080` for ngrok sharing. Other people's browsers cannot access your `localhost:8080`.

## Seed Test Users

There are three seed tools:

- `seed` creates 100 test users by calling the backend API.
- `seed-credentials` prints emails of seeded users.
- `seed-drop` removes seeded users.

Run these after the app is already running. They are one-time Docker Compose services, so you do not need to set API or database env variables manually.

### Development Docker

Start the app:

```bash
docker compose -f compose.dev.yaml up --build
```

In another terminal:

```bash
docker compose -f compose.dev.yaml run --rm seed
docker compose -f compose.dev.yaml run --rm seed-credentials
docker compose -f compose.dev.yaml run --rm seed-drop
```

### Production-Like Docker

Start the app:

```bash
docker compose -f compose.prod.yaml --env-file .env.prod up --build
```

In another terminal:

```bash
docker compose -f compose.prod.yaml --env-file .env.prod run --rm seed
docker compose -f compose.prod.yaml --env-file .env.prod run --rm seed-credentials
docker compose -f compose.prod.yaml --env-file .env.prod run --rm seed-drop
```

These commands also work when sharing through ngrok because the seed containers run inside the Docker network and talk to `api` and `postgres` directly.

### Recommended Reviewer Flow

Start production-like Docker:

```bash
docker compose -f compose.prod.yaml --env-file .env.prod up --build
```

Seed users:

```bash
docker compose -f compose.prod.yaml --env-file .env.prod run --rm seed
```

Show test credentials:

```bash
docker compose -f compose.prod.yaml --env-file .env.prod run --rm seed-credentials
```

Open:

```txt
http://localhost
```

To share:

```bash
ngrok http 80
```

Drop seeded users when done:

```bash
docker compose -f compose.prod.yaml --env-file .env.prod run --rm seed-drop
```

## Mock Frontend

To run only the frontend with mock data:

```bash
cd client
npm run dev:mock
```

## Manual Setup Without Docker

Manual setup is optional. Use it if you do not want to run the app with Docker.

### 1. Start the backend

```bash
cd server
./gradlew bootRun
```

On Windows:
```bat
cd server
gradlew.bat bootRun
```

Wait for `Tomcat started on port 8080`.

### 2. Start the frontend

```bash
cd client
npm install
npm run dev
```

Create a `.env` file in `client/` (copy from `.env.example`).

Frontend runs at [http://localhost:5173](http://localhost:5173).

### 3. Local PostgreSQL without Docker

If Docker is not available, install PostgreSQL locally and add this to `server/src/main/resources/application.properties`: `spring.docker.compose.enabled=false`.

Database credentials: `mydatabase` / `myuser` / `secret`

---

## REST API Endpoints

Full API docs available at [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

---

## WebSocket Endpoints

The app uses WebSocket (STOMP over SockJS) for real-time features.

**Development endpoint:** `ws://localhost:8080/ws`  
**Production-like/ngrok endpoint:** `/ws`

### Subscribe (listen for events)

| Topic | Description |
| --- | --- |
| `/topic/chat/{chatId}` | New messages in a chat |
| `/topic/chat/{chatId}/typing` | Typing indicator from the other user |
| `/topic/user/{userId}/chats` | Chat list updates - use to reorder by most recent |
| `/topic/user/{userId}/notifications` | Global new message notifications |
| `/topic/presence` | Online/offline status updates |

### Send (publish events)

| Destination | Description |
| --- | --- |
| `/app/chat/{chatId}/send` | Send a message |
| `/app/chat/{chatId}/typing` | Send typing status |

### Notes
- Only chat participants can subscribe to `/topic/chat/{chatId}`
- Only chat participants can send typing events 
- Heartbeat every 10 seconds to keep connections alive

## Project Structure

```
match-me-web/
  server/                          # Spring Boot backend
    src/main/java/com/example/web/
      auth/                        # Registration, login, JWT
      chat/                        # Chat, messages, WebSocket
      config/                      # Security, CORS, WebSocket config
      connection/                  # Connection requests
      dismissal/                   # Recommendation dismissals
      profile/                     # Profile, bio, interests
      recommendation/              # Matching algorithm
      user/                        # User endpoints
    src/main/resources/
      db/migration/                # Flyway SQL migrations
      application.properties       # App configuration
  client/                          # React + TypeScript frontend
    src/
      app/                         # Routes and layouts
      entities/                    # TypeScript entity types
      features/                    # Feature modules
      pages/                       # Page components
      shared/                      # Shared components and utils
      widgets/                     # Reusable UI widgets
  scripts/
    seed.js                        # Creates 100 test users
    drop.js                        # Removes seed users
    seed-credentials.js            # Returns seed users credentials
```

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

---

## Made by Andrii Myronenko, Maksim Dzjubenko & Margreth Säinas
