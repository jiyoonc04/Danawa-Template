# Rising Model Radar - Danawa Auto Sales Analysis

## Overview

This is a Korean automobile sales analytics dashboard that tracks "rising models" from Danawa auto sales data. The application displays month-over-month sales performance, ranking changes, and growth metrics for both domestic and imported vehicle models. Users can filter by nation type, month, minimum sales threshold, and exclude new entries to analyze trending car models.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **Build Tool**: Vite with React plugin

The frontend follows a component-based architecture with:
- Page components in `client/src/pages/`
- Reusable UI components in `client/src/components/ui/`
- Feature-specific components in `client/src/components/`
- Custom hooks in `client/src/hooks/`

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints under `/api/` prefix
- **Validation**: Zod schemas for request/response validation

Key API endpoints:
- `GET /api/months` - Returns available months for data selection
- `GET /api/models?nation=<domestic|import>&month=<YYYY-MM>` - Returns rising models with calculated scores

### Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Location**: `shared/schema.ts` contains Zod schemas for type validation
- **Current Storage**: In-memory sample data in `server/storage.ts` with realistic Korean car models
- **Database Config**: `drizzle.config.ts` ready for PostgreSQL connection via `DATABASE_URL`

The scoring algorithm uses z-score normalization across three metrics:
- Month-over-month absolute change (55% weight)
- Month-over-month percentage change (35% weight)
- Rank change (10% weight)

### Shared Code
The `shared/` directory contains TypeScript types and Zod schemas used by both frontend and backend, ensuring type safety across the full stack.

### Build System
- Development: Vite dev server with HMR proxied through Express
- Production: esbuild bundles server code, Vite builds client to `dist/public/`
- Custom build script in `script/build.ts` handles both builds

### Netlify Deployment
- **Configuration**: `netlify.toml` in project root
- **Build Command**: `npx tsx script/build-netlify.ts`
- **Publish Directory**: `dist/public`
- **Serverless Functions**: `netlify/functions/api.ts` wraps Express routes using `serverless-http`
- **API Routing**: `/api/*` redirects to `/.netlify/functions/api/:splat`
- **SPA Routing**: `/*` redirects to `/index.html` for client-side routing

## External Dependencies

### Database
- **PostgreSQL**: Configured via Drizzle ORM (requires `DATABASE_URL` environment variable)
- **Session Store**: connect-pg-simple for Express sessions

### UI Component Libraries
- **Radix UI**: Full suite of accessible primitives (dialog, dropdown, tabs, etc.)
- **shadcn/ui**: Pre-styled component system using Radix + Tailwind
- **Embla Carousel**: For carousel/slider components
- **cmdk**: Command palette component

### Data & Validation
- **Zod**: Runtime type validation for API parameters and schemas
- **drizzle-zod**: Zod schema generation from Drizzle ORM schemas
- **date-fns**: Date formatting and manipulation

### Development Tools
- **Vite Plugins**: Replit-specific plugins for error overlay, cartographer, and dev banner
- **TypeScript**: Strict mode with path aliases (`@/` for client, `@shared/` for shared)