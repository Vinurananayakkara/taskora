# Taskora

**Where teams transform ideas into real progress.**

Taskora is a modular-monolith project and task management SaaS. The repository contains two independently runnable applications:

- `taskora-client` — React 19, TypeScript, Vite, Tailwind CSS, React Three Fiber and Drei.
- `taskora-server` — Java 21, Spring Boot and MongoDB.

## Requirements

- Node.js 20.19+ (Node 22 recommended)
- Java 21
- Maven 3.9+
- Docker Desktop (optional, for local MongoDB) or MongoDB Atlas

## Frontend setup

```bash
cd taskora-client
npm install
npm run dev
```

Open `http://localhost:5173`.

The landing page uses React Three Fiber for a procedural metallic 3D centerpiece. It currently uses custom geometry so the scene runs without a separately supplied 3D model. A bespoke GLB sculpture can replace or extend it in a later visual-asset pass.

## Backend setup

Start local MongoDB from the repository root:

```bash
docker compose up -d mongodb
```

Then run the API:

```bash
cd taskora-server
mvn spring-boot:run
```

Health endpoint: `http://localhost:8080/api/v1/health`  
Swagger UI: `http://localhost:8080/swagger-ui.html`

## Brand system

| Token | Value | Use |
|---|---|---|
| Midnight Navy | `#131B2B` | Primary dark theme and text |
| Slate Blue | `#2F4A63` | Secondary surfaces |
| Ocean Teal | `#5B91A3` | Brand accent |
| Mint Frost | `#CFEAE0` | Highlights and soft backgrounds |
| White | `#FFFFFF` | Light background |
| Soft Surface | `#F4F8F7` | Light cards |

## Current implementation status

- [x] React + TypeScript + Vite foundation
- [x] Spring Boot / Java 21 foundation
- [x] MongoDB configuration and local Docker Compose
- [x] Official Taskora brand palette
- [x] Responsive marketing landing page structure
- [x] React Three Fiber procedural 3D hero scene
- [x] Floating productivity preview panels
- [x] Scroll reveal, hover and reduced-motion handling
- [ ] Replace procedural centerpiece with final custom GLB sculpture
- [ ] Authentication and JWT (next backend phase)
- [ ] Workspace, project and task modules

## Architecture

```text
taskora/
├── taskora-client/
│   └── src/
│       ├── app/
│       ├── components/3d/
│       ├── features/landing/
│       ├── styles/
│       └── main.tsx
├── taskora-server/
│   └── src/main/java/com/nanayakkara/taskora/
└── docker-compose.yml
```

Never commit database credentials, signing keys or API keys. Configure secrets through environment variables.
