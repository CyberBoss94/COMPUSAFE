# CompuSafe - Interactive Cybersecurity Labs

## Overview

CompuSafe is an educational platform designed to teach encryption and decryption concepts through hands-on interactive simulations. The application provides two main learning modules: symmetric encryption (AES, DES, 3DES, Blowfish) and asymmetric encryption (RSA, ECC, DSA, Diffie-Hellman). Students can experiment with different algorithms, encrypt/decrypt messages, generate key pairs, and test their knowledge through built-in quizzes. The platform tracks user progress and provides a comprehensive learning experience for cybersecurity education.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for build tooling and development
- **UI Library**: Shadcn/UI components built on top of Radix UI primitives with Tailwind CSS for styling
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: React Query (TanStack Query) for server state management and data fetching
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Component Structure**: Modular component architecture with separate directories for UI components, lab components, and layout components

### Backend Architecture
- **Server**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with endpoints for progress tracking and knowledge check submissions
- **Request Handling**: Express middleware for JSON parsing, request logging, and error handling
- **Development Setup**: Hot module replacement with Vite integration for seamless development experience

### Data Storage Solutions
- **Database ORM**: Drizzle ORM configured for PostgreSQL with type-safe schema definitions
- **Schema Design**: Three main entities - users, lab progress, and knowledge checks with proper foreign key relationships
- **Development Storage**: In-memory storage implementation with demo data for development and testing
- **Migration System**: Drizzle Kit for database schema migrations and management

### Authentication and Authorization
- **Demo Implementation**: Currently uses a hardcoded demo user for development purposes
- **Session Management**: Basic user identification system ready for expansion to full authentication
- **Security Considerations**: Database queries properly scoped by user ID to prevent data leakage

### External Dependencies
- **Database**: PostgreSQL via Neon serverless database with connection pooling
- **Crypto Libraries**: CryptoJS for client-side encryption/decryption operations and algorithm implementations
- **UI Components**: Extensive use of Radix UI primitives for accessible, unstyled components
- **Build Tools**: Vite for fast development builds, ESBuild for production bundling
- **Development Tools**: TypeScript for type safety, Drizzle Kit for database management
- **Styling**: Tailwind CSS with PostCSS for processing and class variance authority for component variants