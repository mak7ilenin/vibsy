# Vibsy - Match-Me (Web)

Vibsy is a dating and connection platform that matches people based on personality, lifestyle and interests. Users complete a profile, get matched with compatible people nearby, connect and chat in real time.

## Tech Stack

- **Backend:** Java 21, Spring Boot, Spring Data JPA, Spring Security, STOMP WebSocket, Flyway
- **Database:** PostgreSQL with PostGIS for proximity-based location filtering
- **Frontend:** React, TypeScript, Vite

---

## Requirements

- Java 21
- Node.js 18+
- Docker (or PostgreSQL installed locally)

---

## Setup and Installation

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

### 3. Running without Docker

If Docker is not available, install PostgreSQL locally and add this to `server/src/main/resources/application.properties`: `spring.docker.compose.enabled=false`.

Database credentials: `mydatabase` / `myuser` / `secret`

---

## REST API Endpoints

Full API docs available at [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

---

## WebSocket Endpoints

The app uses WebSocket (STOMP over SockJS) for real-time features.

**Connect to:** `ws://localhost:8080/ws`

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