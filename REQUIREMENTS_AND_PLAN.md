# match-me — requirements

```
match-me web
Create a full-stack recommendation application, to connect users based on their profile information.

The Situation
Sometimes, it's hard to make new connections with people, and this is a problem that you currently face without even knowing it.

It could be a love interest, a professional connection, an aqueuatence with which to enjoy live music, a dog-walking companion, or someone to play board games with.

Either way, whatever or whoever those missing connections are in your life, you're going to set about solving it now.

You'll make a recommendation platform, which matches people based on their interests, preferences and characteristics. It can match any profile of person, that's up to you.

Functional requirements
You will create a full-stack application, which matches user profiles based on your own recommendation algorithm.

It will allow users to register, view potential matches, connect with other users and chat.

Registration
Enable users to sign up with a unique email address, and a password.

The password must be securely protected using bcrypt with a salt.

Log in
Users log in with their email address and password.

Sessions are managed with a JWT.

User must be able to log out from any page in the application.

User Profile
Users must complete their profile before they are able to see recommendations or connect with other users.

Users will be matched based on their profiles, and the profile must be completed before any recommendations are made.

The contents of the bio are up to you. You may choose to have a first and last name if it is for professional connections, or a username if it is for gamers. You may also chose to have some kind of "About me", again this is up to you.

You'll need to capture biographical information about the user. What are their interests, hobbies or any other relevant information? What food or music do they like? Do they like long walks? Do they like interplanetary travel?

Users will also need to specify what they're looking for. Perhaps someone from Mars is looking for someone from Venus. A good recommendation would be someone from Venus who is looking for someone from Mars. Of course, that is if you are making a matching product for aliens.

Users should be able to add/remove/change their profile picture. If no picture is uploaded, some kind of placeholder image should be shown in its place "👤".

Users must be able to modify their profile information at any time.

Your recommendation must be powered by no fewer than 5 biographical data points.

Profiles are not searchable, and should not be findable. Profiles are viewable by other users, only if:

They are recommended
There is an outstanding connection request
They are connected
The email address is considered to be private, and must not be shown to anyone except to the the authenticated user.

Locations
You'll need to implement some rudimentary location based sense-checking.

If the best possible match is impractically far away, then they are not a suitable recommendation.

This system could be a list of cities, where matches are only possible within that cities. The locations and location types are up to you.

Recommendations
Users must be able to see a list of recommended connections. This list must be prioritized to show the strongest matches first.

How the list is presented is up to you, it could be a simple list with connect/dismiss buttons, or some kind of "swipe right to like" functionality. Once a potential user is dismissed, they should not be recommended again.

Not all recommendations will be perfect. You'll need to find some way to score recommendations, so that your users don't get bored scrolling through a list of users they don't want to connect with.

You could decide that some biographical data points are more relevant than others, or ask users which data points they care about more.

Weak recommendations must be avoided. The criteria for how close a match is, is up to you. But you must be able to defend your implementation, and demonstrate that it works.

The user can get a maximum of 10 recommendations at a time.

Connections
When a user sees a recommendation that they find interesting, they can request to connect with them.

Users must be able to see a list of connection requests, where they can accept or dismiss requests.

It must be possible to disconnect with a user, if they are no longer interesting.

Chat
Once two users are connected, they are able to chat with one another.

From the connected user's profile, it must be possible to start or resume a chat. Only one chat history can exist between two users.

The chat history must be visible to both users. You'll need to paginate this, to avoid massive response bodies.

Users must be able to see a list of all of their chats, with the most recent chats appearing first.

There must be some icon to notify users that they have unread messages.

The chat implementation must be real-time, and not rely on polling. If a new message is received:

The unread chat notification should appear
The chats should be reordered to show the most recent first
The message should immediately appear in the chat view, if the user is already observing that chat.
The date/time should be displayed for each chat message.

Endpoints
You're not exactly sure if you'll invite more people to contribute towards the project, and decide to implement an unopinionated generic API. It'll require a bit of over fetching to use.

You must implement the following RESTful endpoints. None of them must return authentication-related data.

/users/{id}: which returns the user's name and link to the profile picture.
/users/{id}/profile: which returns the users "about me" type information.
/users/{id}/bio: which returns the users biographical data (the data used to power recommendations).
/me: which is a shortcut to /users/{id} for the authenticated user. You should also implement /me/profile and /me/bio.
/recommendations: which returns a maximum of 10 recommendations, containing only the id and nothing else.
/connections: which returns a list connected profiles, containing only the id and nothing else.
All of the responses for /users data must also contain the id.

If the id is not found, or the user does not have permission to view that profile, it must return HTTP404.

Example usage: Let's say you wanted to show a list of recommendations with icons reflecting their bio, then you'd need to:

fetch /recommendations to get a list of ids
fetch /users/{id} for name and profile picture for each user
fetch /users/{id}/bio for biographical information for each user
Combine all the data into one object.
Technical Requirements
Your back-end application must be implemented using primary language from Coding Fundamentals.
Your front-end application must be implemented in React using Typescript.
Your data must be persisted in a PostgreSQL database.
Your application must be secure. It must not leak private information, or allow access to data which must not be seen.
Your application must be responsive, it must render well on mobile and desktop browsers.
Review
It will be more interesting during the review, if there are many users in the system. You should create some way to load fictitious users into the system, with different profiles, to see how matching works with some scale.

Let's say with a minimum of 100 users.

It must be possible to drop your database, and reload those users as a separate step so the reviewer can see your application working with no users, few users or many users.

Extra requirements
Online
Show an online/offline indicator on the user's profile and chat views.

Typing in progress
Show a "typing" in progress indicator on the chat view 💬. When a user starts typing a message, the recipient should see this. It should disappear if the user stops typing for a while.

Proximity-based location
Instead of a simple list of locations, implement a proper proximity based recommendation filter. It should:

Get the user's location from the browser API.
Store the coordinates.
Ask the user to specify a maximum radius in their preferences.
Only recommend within this radius.
You'll need to show that it works.
You may face performance issues, as calculating distances between GPS coordinates can strain traditional SQL databases. These databases lack efficient spatial indexing and optimized spatial queries, leading to slower query execution and scalability issues. You may want to consider a specialized geospatial database for this problem.

Bonus functionality
You're welcome to implement other bonuses as you see fit. But anything you implement must not change the default functional behavior of your project.

You may use additional feature flags, command line arguments or separate builds to switch your bonus functionality on.

Resources
None

Useful links
PostgreSQL
bcrypt & salt
JWT
REST
What you'll learn
REST
Full stack application
React
Typescript
Uploading images
Recommendations
Realtime programming
Security
JWT
Responsive web apps
Deliverables and Review Requirements
All source code and configuration files
A README file with:
Project overview
Setup and installation instructions
Usage guide
Any additional features or bonus functionality implemented
During the review, be prepared to:

Demonstrate your application's functionality
Explain your code and design choices
Discuss any challenges you faced and how you overcame them
```

---

## Implementation outline (must ship)

This section extracts the **mandatory product behavior**, **REST surface**, and **user stories** from the brief above so implementation has a single checklist.

### Main features

| Area | What must work |
|------|----------------|
| **Auth** | Register with unique email + password; login with email + password; **bcrypt + salt** for passwords; **JWT** sessions; logout (client discards token; no auth secrets in generic user API responses). |
| **Profile** | User completes profile **before** recommendations or connecting; **≥5 biographical / matching inputs** feed the recommender; profile editable anytime; **picture** add/change/remove with **placeholder** when missing; **email never** exposed except to the account owner. |
| **Privacy & visibility** | Profiles are **not searchable**. Another user may see profile data only if: **recommended**, **pending connection**, or **connected**; otherwise treat as not found (**HTTP 404**). |
| **Location** | **Proximity-based** matching: store coordinates, user sets **max radius**; do not recommend impractically far candidates; show it works (PostGIS or equivalent — see `KEY_PACKAGES_BACKEND.md` and `DB_SCHEMA.md`). |
| **Recommendations** | List **prioritized** (strongest first), **scored** with defensible rules, **weak matches avoided** via threshold/weights; **max 10** per fetch; **dismiss** ⇒ never show again in recommendations. |
| **Connections** | Send connection request from a recommendation; **incoming requests** list with accept / dismiss; **disconnect** when no longer wanted. |
| **Chat** | After **accepted** connection: **one** thread per pair; **paginated** history; **real-time** delivery (**no polling**); chat list **sorted by recent activity**; **unread** indicator; **message timestamps**; from connected profile, **start or resume** chat. |
| **Realtime UX** | **Online/offline** indicator on profile and chat; **typing** indicator in chat (shows while typing, clears after idle). |
| **Review / demo** | **Seed ≥100** fictitious users; **drop DB + reload seed** as a separate step; responsive **React + TypeScript** UI. |

### Endpoints

**Contract rule (brief):** generic read API — none of these return **authentication-related** data; combine multiple calls in the client where needed.

**Required by the brief (read model; ids included where stated):**

| Method | Path | Response intent |
|--------|------|-----------------|
| `GET` | `/me` | Same as `/users/{id}` for the authenticated user (e.g. name + picture link). |
| `GET` | `/me/profile` | Same as `/users/{id}/profile` for the current user. |
| `GET` | `/me/bio` | Same as `/users/{id}/bio` for the current user. |
| `GET` | `/users/{id}` | User **id**, **name**, **profile picture** link (no email). |
| `GET` | `/users/{id}/profile` | “About me” style fields (e.g. location label, narrative — **not** precise lat/lon unless explicitly agreed). |
| `GET` | `/users/{id}/bio` | Biographical / matching-facing data used for recommendations. |
| `GET` | `/recommendations` | **At most 10** user **ids**, strongest matches first; **ids only** (client composes cards via `/users/*`). |
| `GET` | `/connections` | Connected profiles as **ids only** (or agreed list shape — still no auth leakage). |

**404 rule:** `GET /users/...` and related user resources return **HTTP 404** if the id does not exist **or** the caller **may not** view that profile (no distinction that leaks existence).

**Implied by the same brief (write paths + chat; agree exact paths in OpenAPI — names are project choices):**

| Purpose | Typical verbs (document one set) |
|---------|----------------------------------|
| Register / login | `POST` register, `POST` login (returns JWT — not mixed into `/users/{id}` responses). |
| Profile & bio updates | `PATCH` or `PUT` on `/me/profile`, `/me/bio` (and picture upload/delete as agreed). |
| Recommendations | `POST` dismiss (e.g. body `{ "userId": … }`), idempotent behavior documented. |
| Connections | Request, list pending/incoming, accept, reject/dismiss, disconnect — REST resources aligned with `connections` state machine. |
| Chat | List threads, **paginated** messages, optional mark-read; **WebSocket** (or STOMP) for new messages, reorder, unread, typing, presence — **not** long-polling. |

When you add OpenAPI (or an internal API note), document CORS, JWT (`Authorization: Bearer`), WebSocket auth, message envelope, and error body shape there.

### User stories (acceptance-level)

- **As a** new user, **I want to** register and log in **so that** I have a secure account and a JWT-backed session.
- **As a** user, **I want to** complete and later edit my profile (including picture and matching preferences) **so that** recommendations reflect me and I can fix mistakes anytime.
- **As a** user, **I want** my email to stay private **so that** only I see it.
- **As a** user, **I want** recommendations ordered with the best matches first and at most ten at a time **so that** I do not scroll endless poor fits.
- **As a** user, **I want to** dismiss someone **so that** they never appear in my recommendations again.
- **As a** user, **I want to** send a connection request to someone I like **so that** we can connect if they accept.
- **As a** user, **I want to** see incoming requests and accept or dismiss them **so that** I control who connects with me.
- **As a** user, **I want to** disconnect **so that** I can end a connection I no longer want.
- **As a** connected user, **I want** one chat thread per person and paginated history **so that** loading stays fast.
- **As a** connected user, **I want** new messages, unread state, and list order to update in real time **so that** the app feels live without refreshing.
- **As a** user, **I want** online/offline and typing indicators in chat **so that** I know when the other person is there and composing.
- **As a** reviewer, **I want to** reset the DB and load ≥100 seeded users **so that** matching and scale are demonstrable.

### Related docs

- [`KEY_PACKAGES_BACKEND.md`](KEY_PACKAGES_BACKEND.md) — backend dependencies and stack.
- [`DB_SCHEMA.md`](DB_SCHEMA.md) — DBML schema.
- [Documentation index](README.md)
