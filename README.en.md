# Weave

Weave is a full-stack blog / content platform built as a pnpm monorepo. It consists of three apps — a public site, an admin dashboard, and a backend API — plus two internal packages for shared components and shared types.

## Overview

| App / Package         | Description                                                                                                         |
| --------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `apps/client`         | Public site built with Nuxt 4 (SSR), providing the home page, article details, and category browsing                |
| `apps/admin`          | Admin dashboard built with Vue 3 + Element Plus, providing login, article management, and category management       |
| `apps/server`         | Backend API built with NestJS + TypeORM + MySQL, with modules for auth, articles, categories, statistics, and users |
| `packages/components` | Shared Vue animation components (GSAP, ogl, matter-js, lenis, motion-v, etc.)                                       |
| `packages/types`      | Shared TypeScript type definitions                                                                                  |

## Tech Stack

**Client**

- Nuxt 4 / Vue 3 / vue-router
- Tailwind CSS 4
- md-editor-v3 (Markdown rendering)

**Admin**

- Vue 3 + Vite 8
- Element Plus
- Tailwind CSS 4
- Axios, md-editor-v3

**Server**

- NestJS 12 (Express platform)
- TypeORM + MySQL 9 (mysql2 driver)
- JWT authentication (@nestjs/jwt) + bcryptjs password hashing
- class-validator / class-transformer validation
- @nestjs/throttler rate limiting, Joi env validation

**Tooling**

- pnpm workspace (monorepo)
- TypeScript 6
- ESLint 10 (flat config) + Prettier
- cspell spell checking
- commitlint + commitizen (cz-git) commit conventions
- lefthook Git hooks
- dotenv-cli multi-environment variable management
- tsdown for building packages
- Docker Compose (MySQL)

## Prerequisites

- Node.js >= 24.21.0
- pnpm >= 12.4.1
- Docker (for running MySQL; an existing MySQL instance also works)

## Getting Started

### 1. Clone and install dependencies

```bash
git clone <repository-url>
cd weave
pnpm install
pnpm build:packages
```

### 2. Prepare environment variables

Reference `.env.example` to create `.env.dev` / `.env.prod`.

Key variables:

| Variable                                     | Description                                                   |
| -------------------------------------------- | ------------------------------------------------------------- |
| `MYSQL_*`                                    | MySQL connection settings (host, port, database, credentials) |
| `JWT_SECRET` / `JWT_EXPIRES_IN`              | JWT secret and expiry                                         |
| `NITRO_PORT`                                 | Client port                                                   |
| `VITE_PORT`                                  | Admin port                                                    |
| `SERVER_PORT`                                | Server port                                                   |  
| `CLIENT_CORS_ORIGINS` / `ADMIN_CORS_ORIGINS` | CORS allowlists                                               |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD`          | Admin dashboard credentials                                   |

### 3. Start MySQL

Start MySQL via Docker Compose (reads database settings from `.env`):

```bash
docker compose up -d
```

### 4. Run database migrations

```bash
pnpm --filter "./apps/server" run migration:run:dev
```

### 5. Start development servers

```bash
# Backend (http://localhost:8082)
pnpm server:dev

# Client (http://localhost:8080)
pnpm client:dev

# Admin (http://localhost:8081)
pnpm admin:dev
```

## Build & Deployment

### Build

```bash
# Build all apps (client / admin / server)
pnpm build:apps

# Build packages (components / types)
pnpm build:packages

# Build individually
pnpm client:build
pnpm admin:build
pnpm server:build
```

### Production Deployment

1. Update production settings in `.env.prod` (database, JWT, CORS, etc.).
2. Build the apps:

```bash
pnpm build:apps
```

3. Run production migrations and start the backend:

```bash
pnpm --filter "./apps/server" run migration:run:prod
pnpm --filter "./apps/server" run start:prod   # node dist/main
```

4. Client and admin frontends:
   - client: `nuxt build` output — serve with Node, or run `nuxt generate` for a static site behind Nginx / a CDN.
   - admin: Vite static output (`dist/`) — deploy to any static server or CDN, and reverse-proxy API requests to the backend.

### MySQL Deployment

For production, continue using `docker-compose.yml` to run MySQL (data persisted in the `weave-volume` volume, port bound to localhost only at `127.0.0.1:3306`), or use your own database instance.

## Useful Scripts

| Command                                                | Description                           |
| ------------------------------------------------------ | ------------------------------------- |
| `pnpm client:dev`                                      | Start client dev server               |
| `pnpm admin:dev`                                       | Start admin dev server                |
| `pnpm server:dev`                                      | Start backend dev server (watch mode) |
| `pnpm build:apps`                                      | Build all apps                        |
| `pnpm build:packages`                                  | Build all shared packages             |
| `pnpm lint:eslint`                                     | Run ESLint                            |
| `pnpm lint:prettier`                                   | Format with Prettier                  |
| `pnpm lint:cspell`                                     | Spell check                           |
| `pnpm commit`                                          | Interactive commit via commitizen     |
| `pnpm --filter "./apps/server" run migration:generate` | Generate a database migration         |
| `pnpm --filter "./apps/server" run migration:revert`   | Revert a migration                    |
