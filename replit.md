# Ilias Anouar Portfolio

## Overview

A professional, bilingual (English/French) portfolio website for a Full Stack Developer. Built with React, TypeScript, and Express, featuring a modern UI with dark/light mode, smooth animations, and a contact form with database persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and caching
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for page transitions and element animations
- **Smooth Scrolling**: react-scroll for navigation between sections
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for type-safe request/response validation
- **Build System**: Custom build script using esbuild for server bundling, Vite for client

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` - contains tables for users, projects, experience, skills, and messages.
- **Unique Constraints**: Skills are unique by name to prevent duplicates.
- **Migrations**: Drizzle Kit with `db:push` command for schema synchronization

### Admin Dashboard
- **Authentication**: Secure session-based login with password hashing (bcryptjs).
- **Management**: Full CRUD operations for Projects, Professional Experience, and Skills.
- **Inbound Messages**: Real-time view and management of contact form submissions.
- **Features**: Search and pagination for skills, date-based sorting for experience.

### Key Design Patterns
- **Monorepo Structure**: Client (`client/`), server (`server/`), and shared code (`shared/`) in one repository
- **Path Aliases**: `@/` maps to client source, `@shared/` maps to shared code
- **Type Safety**: End-to-end type safety from database schema to API routes to frontend forms using Zod and Drizzle-Zod

### Internationalization
- Custom language hook (`use-language.tsx`) with translation dictionary supporting English and French
- Language toggle persists user preference

### Theming
- Dark/light mode toggle with CSS custom properties
- Theme preference stored in localStorage

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management

### UI Component Libraries
- **shadcn/ui**: Pre-built accessible components using Radix UI primitives
- **Radix UI**: Headless UI components for dialogs, tooltips, dropdowns, etc.
- **Lucide React**: Icon library

### Development Tools
- **Vite**: Frontend build tool with HMR
- **Replit Plugins**: Runtime error overlay, cartographer, and dev banner for Replit environment