# Radiantworkflows Agency Website

## Overview

Radiantworkflows is a premium AI automation agency website built with React and Express.js. The application showcases AI automation services, intelligent agents, and AI-powered websites for local businesses, coaches, consultants, and creative agencies. The project follows a modern full-stack architecture with a focus on premium design aesthetics inspired by high-end tech companies like Linear and Vercel.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Shadcn/ui component library with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design system implementing dark theme with premium aesthetics
- **State Management**: TanStack Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Structure**: RESTful API design with `/api` prefix for all endpoints
- **Middleware**: Custom logging middleware for request/response tracking
- **Error Handling**: Centralized error handling with appropriate HTTP status codes

### Design System
- **Color Scheme**: Dark theme with deep black to charcoal gradients, high contrast white text
- **Typography**: Inter/Geist fonts with consistent weight hierarchy (300-700)
- **Layout**: Maximum 4-section page structure with generous spacing using Tailwind primitives
- **Component Strategy**: Card-based layouts with subtle hover effects and blue-white accent colors

### Database Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: PostgreSQL-compatible schema with user management structure
- **Migrations**: Drizzle Kit for database schema management and migrations
- **Connection**: Neon Database serverless PostgreSQL for scalable cloud hosting

### Development Workflow
- **Package Management**: npm with lockfile for consistent dependency versions
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Asset Management**: Vite alias system for clean import paths (@, @shared, @assets)
- **Development Server**: Hot module replacement with error overlay for enhanced DX

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon Database
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect support
- **express**: Web application framework for Node.js backend
- **react**: Frontend UI library with TypeScript support
- **@tanstack/react-query**: Server state management and caching

### UI Component Libraries
- **@radix-ui/react-***: Comprehensive set of accessible UI primitives (accordion, dialog, dropdown, etc.)
- **shadcn/ui**: Pre-built component library built on Radix UI
- **tailwindcss**: Utility-first CSS framework for rapid UI development
- **class-variance-authority**: Type-safe component variants management
- **lucide-react**: Icon library for consistent iconography

### Development Tools
- **vite**: Build tool and development server
- **typescript**: Static type checking for JavaScript
- **postcss**: CSS processing for Tailwind CSS
- **wouter**: Minimalist routing library for React

### Third-Party Integrations
- **Calendly**: External scheduling service integration for consultation bookings
- **Google Fonts**: CDN-hosted fonts (Inter, Geist, DM Sans, Fira Code, Architects Daughter)
- **Replit**: Development environment integration with banner and error modal plugins

### Database Configuration
- **Environment**: DATABASE_URL environment variable for PostgreSQL connection
- **Schema Location**: Shared schema definition in `/shared/schema.ts`
- **Migration Strategy**: Drizzle Kit push command for schema synchronization