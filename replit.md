# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### Systems (`artifacts/systems`)
- **Kind**: react-vite web app
- **Preview path**: `/` (root)
- **Purpose**: "Systems" — a mobile-first visual learning app starting with Energy Systems
- **Tech**: React + TypeScript + Tailwind CSS + Wouter routing + Framer Motion
- **Persistence**: localStorage (no backend for MVP)
- **Key directories**:
  - `src/data/` — all course content, lessons, and progress logic
  - `src/pages/` — Home, Course, Lesson, Completion screens
  - `src/components/` — reusable UI: LessonCard, ProgressLevel, DailyThoughtCard, VisualCard

### API Server (`artifacts/api-server`)
- Express 5 API at `/api`
- PostgreSQL via Drizzle ORM
- Currently only has health check endpoint

### Mockup Sandbox (`artifacts/mockup-sandbox`)
- UI prototyping sandbox at `/__mockup`
