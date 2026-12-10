# Taskora

**Plan smarter. Work better. Achieve more.**

Taskora is a modular-monolith project and task management SaaS. The repository contains two independently runnable applications:

- `taskora-client` — React, TypeScript, Vite and Tailwind CSS.
- `taskora-server` — Java 21, Spring Boot and MongoDB.

## Requirements

- Node.js 20.19+ (Node 22 recommended)
- Java 21
- Maven 3.9+
- Docker Desktop (optional, for local MongoDB) or MongoDB Atlas

## Configure environment

Copy `.env.example` as a reference. Spring Boot does not automatically load the root `.env` file, so export variables in your terminal or configure them in your IDE run configuration. Never commit real credentials.

## Start local MongoDB (optional)

From the repository root: `docker compose up -d mongodb`

## Start backend

```bash
cd taskora-server
mvn spring-boot:run
```

Health endpoint: `http://localhost:8080/api/v1/health`  
Swagger UI: `http://localhost:8080/swagger-ui.html`

## Start frontend

```bash
cd taskora-client
npm install
npm run dev
```

Open `http://localhost:5173`.

## Phase 1 status

- [x] Separate client and server applications
- [x] React + TypeScript + Vite + Tailwind foundation
- [x] Spring Boot / Java 21 foundation
- [x] MongoDB connection configuration
- [x] Environment-based configuration
- [x] CORS baseline
- [x] Health endpoint and OpenAPI UI configuration
- [x] Local MongoDB Docker Compose option
- [ ] Verify dependency installation and live MongoDB connection in your environment

JWT login, refresh-token rotation, and application roles are deferred to Phase 2. Temporary HTTP Basic security protects non-health endpoints until JWT is implemented.

## Structure

```text
taskora/
├── taskora-client/src/{app,components,features,lib,stores,styles}
├── taskora-server/src/main/java/com/nanayakkara/taskora/{config,controller,dto,response,service}
├── docker-compose.yml
└── .env.example
```
