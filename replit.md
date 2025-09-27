# Yala Soft Drink Website

## Overview

This is a full-stack web application for Yala, Angola's premium soft drink brand. The application serves as a digital showcase featuring the brand's story, product lineup, and contact functionality. Built with modern web technologies, it presents an engaging, mobile-responsive experience that reflects Yala's vibrant energy and youthful brand identity.

The site features a single-page application design with sections for hero presentation, product showcase with filtering capabilities, brand storytelling, and customer contact forms. The application emphasizes visual appeal with a red-based color scheme, clean typography, and interactive components that celebrate Angola's beverage culture.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built as a React single-page application using TypeScript and Vite for fast development and building. The component architecture follows a modular design with:
- **Component Library**: Extensive use of Radix UI primitives with shadcn/ui styling for consistent, accessible components
- **Styling System**: Tailwind CSS with custom design tokens and HSL color variables for theme consistency
- **State Management**: React hooks for local state, TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

### Backend Architecture
The server is built with Express.js following RESTful API patterns:
- **API Layer**: Express routes handling contact form submissions and data retrieval
- **Storage Layer**: Abstract storage interface with in-memory implementation (ready for database integration)
- **Validation**: Zod schemas for request validation and type safety
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

### Data Storage Solutions
The application uses an abstract storage pattern that currently implements in-memory storage but is designed for easy database integration:
- **Schema Definition**: Drizzle ORM schema definitions for PostgreSQL compatibility
- **Type Safety**: TypeScript types generated from Drizzle schemas
- **Migration Ready**: Drizzle configuration prepared for database migrations

### Development and Build System
- **Development Server**: Vite with HMR for fast development cycles
- **Build Process**: Multi-stage build with Vite for frontend and esbuild for backend
- **TypeScript**: Full TypeScript implementation with strict type checking
- **Path Aliases**: Configured aliases for clean imports and better organization

### Component Design System
The application follows a design system approach with:
- **Color Palette**: HSL-based color system with CSS custom properties for theme switching
- **Typography**: Poppins and Inter font families optimized for Portuguese content
- **Spacing**: Consistent Tailwind spacing scale (4, 6, 8, 12, 16, 24)
- **Interactive States**: Hover and active states with elevation effects
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

## External Dependencies

### Core Framework Dependencies
- **React 18**: Frontend framework with modern hooks and concurrent features
- **Express.js**: Backend web framework for API development
- **TypeScript**: Type safety across frontend and backend
- **Vite**: Frontend build tool and development server

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Radix UI**: Headless UI components for accessibility and behavior
- **shadcn/ui**: Pre-styled component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography

### Data and State Management
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling with performance optimization
- **Zod**: Schema validation for type-safe data handling
- **Drizzle ORM**: Type-safe database toolkit (configured for PostgreSQL)

### Database and Storage
- **PostgreSQL**: Configured database (via Neon serverless)
- **Drizzle Kit**: Database migration and schema management tools

### Development Tools
- **PostCSS**: CSS processing with Tailwind CSS plugin
- **ESBuild**: Fast JavaScript bundler for production builds
- **Wouter**: Lightweight routing library for React

### Replit Integration
- **Replit Plugins**: Development tools for error handling, cartographer, and dev banner
- **Runtime Error Modal**: Enhanced error debugging in development environment