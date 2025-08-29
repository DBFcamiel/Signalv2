# replit.md

## Overview

This is a newspaper-style web application built with React and Express.js that displays articles in a dynamic, interactive grid layout. The application features a modern newspaper interface with zooming, panning, and article management capabilities. Users can view articles arranged in a newspaper-style grid, vote on articles, and administrators can import articles via CSV upload.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The frontend is built with React using TypeScript and implements a single-page application (SPA) architecture:

- **Component-based Structure**: Uses React functional components with hooks for state management
- **UI Framework**: Implements shadcn/ui components with Radix UI primitives for consistent, accessible design
- **Styling**: TailwindCSS for utility-first styling with custom newspaper-themed fonts (IBM Plex Sans, Inter)
- **State Management**: React Query (@tanstack/react-query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for development and production builds

### Backend Architecture

The backend follows a RESTful Express.js architecture:

- **Framework**: Express.js with TypeScript for type safety
- **Database Layer**: Drizzle ORM with PostgreSQL using Neon serverless database
- **File Upload**: Multer middleware for CSV file processing
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **API Structure**: RESTful endpoints for article CRUD operations and CSV import

### Data Storage

- **Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Two main tables - users and articles with proper relationships
- **Migration**: Drizzle Kit for database schema migrations
- **Fallback Storage**: In-memory storage implementation for development/testing

### Key Features

- **Interactive Newspaper Grid**: Custom drag-and-pan interface with zoom controls
- **Article Management**: Full CRUD operations for articles with voting system
- **CSV Import**: Bulk article import functionality for administrators
- **Responsive Design**: Mobile-first approach with responsive grid layouts
- **Real-time Updates**: React Query for optimistic updates and cache invalidation

### External Dependencies

- **Database**: Neon PostgreSQL serverless database (@neondatabase/serverless)
- **UI Components**: Radix UI primitives for accessible component foundation
- **Form Handling**: React Hook Form with Zod validation (@hookform/resolvers)
- **Styling**: TailwindCSS with PostCSS for processing
- **Development**: Vite with React plugin and TypeScript support
- **Deployment**: Replit-specific plugins for development environment integration
- **File Processing**: CSV parser for bulk data import
- **Date Handling**: date-fns for date manipulation and formatting