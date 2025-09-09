# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Running the Application
```bash
npm run dev       # Start development server with Turbopack
npm run build     # Build production application with Turbopack
npm run start     # Start production server
```

The application runs on http://localhost:3000 by default.

## Architecture Overview

This is a Next.js e-commerce application following Domain-Driven Design (DDD) principles with clean architecture layers:

### Layer Structure

1. **Domain Layer** (`src/domain/`)
   - **Entities**: Core business objects (`Product`, `CartItem`)
   - **Aggregates**: `Cart` - manages cart items and enforces business rules
   - **Value Objects**: `Money` - immutable value type with currency and amount
   - **Repository Interfaces**: Contracts for data persistence (`IProductRepository`, `ICartRepository`)

2. **Application Layer** (`src/application/`)
   - **Server Services**: Business logic orchestration (`ProductService`, `CartService`)
   - **Client Services**: Frontend API clients (`ProductClientService`, `CartClientService`)

3. **Infrastructure Layer** (`src/infrastructure/`)
   - **Repositories**: In-memory implementations of repository interfaces
   - Currently uses in-memory storage with seeded product data

4. **Presentation Layer** (`src/presentation/`)
   - **Components**: React components (`ProductCard`, `CartDrawer`, `Header`)
   - Uses Tailwind CSS v4 for styling

5. **API Layer** (`src/app/api/`)
   - **Container**: Dependency injection setup (`_container.ts`)
   - **Routes**: RESTful endpoints for products and cart operations
   - User identification via `x-user-id` header (defaults to 'anonymous')

### Key Architectural Decisions

- **Dependency Injection**: Services are instantiated in `_container.ts` with repository dependencies
- **Domain Isolation**: Domain entities have no external dependencies
- **Repository Pattern**: Abstracts data persistence, allowing easy swapping of implementations
- **Service Layer**: Separates business logic from API routes
- **Client/Server Service Split**: Clear separation between server-side and client-side services

### API Endpoints

- `GET /api/products` - List all products (optional `?category=` filter)
- `GET /api/products/[id]` - Get single product
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `DELETE /api/cart` - Clear entire cart
- `PUT /api/cart/items/[productId]` - Update item quantity
- `DELETE /api/cart/items/[productId]` - Remove item from cart

### Tech Stack

- **Framework**: Next.js 15.5.2 with App Router and Turbopack
- **Language**: TypeScript with strict mode
- **Styling**: Tailwind CSS v4
- **State Management**: React hooks (useState, useEffect)
- **Code Formatting**: Prettier configuration in `.prettierrc`