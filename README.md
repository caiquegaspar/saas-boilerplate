# 🚀 Fullstack SaaS Boilerplate (Vue 3 + NestJS)

> **A production-ready, highly scalable monorepo architecture for modern SaaS applications.**

This repository serves as a robust foundational boilerplate for building data-driven platforms. It is designed with a strict focus on **end-to-end type safety**, clean architecture, and developer experience (DX).

Built to scale, it separates concerns cleanly between a reactive frontend and a heavy-lifting backend, fully containerized for seamless deployment.

---

## 💻 Tech Stack & Architecture

### Core Infrastructure

- **Architecture:** Monorepo using `pnpm workspaces`
- **Containerization:** Docker & Docker Compose (Dev & Prod optimized)
- **CI/CD:** GitHub Actions (Automated Linting, Type-checking & Builds)
- **Proxy/Web Server:** Nginx with Let's Encrypt SSL automated routing

### 🌐 Frontend (SPA)

- **Framework:** Vue 3 (Composition API) + Vite
- **Language:** TypeScript (Strict Mode)
- **State Management:** Pinia
- **Styling:** Tailwind CSS v4
- **Form Validation:** VeeValidate + Zod
- **Features:** Built-in Headless CMS rendering, progressive form collection, routing guards.

### ⚙️ Backend (REST API)

- **Framework:** NestJS (v11)
- **Language:** TypeScript (Strict Mode)
- **Database:** PostgreSQL 16
- **ORM:** Prisma v7+ (using native `@prisma/adapter-pg`)
- **Authentication:** JWT + Passport + Bcrypt
- **Features:** Automated DB aggregation queries (`groupBy`), event tracking engine, automated daily backups via Cron.

---

## ⚡ Key Features

- **1-Click Developer Onboarding:** A unified `pnpm run setup` command provisions the database, runs migrations, generates typings, and seeds the initial data.
- **Headless CMS Engine:** The frontend is completely data-driven. Copy, sections, and values are injected via the database, editable through a protected Admin Dashboard without triggering a redeploy.
- **Fail-Safe Event Tracking:** Custom analytics engine built to capture user journeys (Views -> Form Starts -> Conversions) with UTM parameter persistence, utilizing silent-catch mechanisms to never block the UI.
- **Security First:** Strictly typed DTOs with `class-validator`, `.env` isolation, secure JWT cookie/bearer handling, and pre-configured database backup rotation.

---

## 🛠️ Quick Start (Local Development)

### Prerequisites

- **Node.js** (v20 LTS or higher)
- **pnpm** (v9 or higher)
- **Docker** running on your machine

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/saas-vue-nestjs-boilerplate.git
cd saas-vue-nestjs-boilerplate

# Install monorepo dependencies
pnpm install

# Setup environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### Run the Ecosystem

Our custom scripts handle everything from Docker orchestration to Prisma generation:

```bash
# Start Postgres, run migrations, and seed the database
pnpm run setup

# Start both Frontend and Backend concurrently
pnpm run dev
```

✅ **You're all set!**

- **App:** `http://localhost:5173`
- **API:** `http://localhost:3000/api`
- **Swagger Docs:** `http://localhost:3000/api/docs`
- **Prisma Studio:** `pnpm run db:studio` (in a new terminal)

---

<p align="center">
  Architected and maintained by <b><a href="https://github.com/caiquegaspar">Caíque Gaspar</a></b>.
</p>
