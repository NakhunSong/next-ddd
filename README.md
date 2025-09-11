# Next.js Application with Domain-Driven Design Architecture

## Architecture Overview

This project demonstrates how **Domain-Driven Design (DDD)** principles and **Clean Architecture** patterns can effectively handle complex business domains, using an e-commerce platform as a representative example of enterprise-level complexity.

## Why DDD Architecture?

### 1. Managing Full-Stack Development Complexity

Next.js is a full-stack framework that enables both frontend and backend implementation in a single project. In this environment, DDD provides:

- **Clear Boundary Definition**: Clean separation between domain logic, API logic, and UI logic
- **Code Reusability**: Domain entities and business logic can be leveraged across both client and server
- **Complexity Isolation**: Each layer can evolve and be tested independently

### 2. Business-Centric Design for Complex Domains

Complex services like e-commerce platforms exemplify domains with intricate business rules:

- Core business logic including product catalog management, shopping cart orchestration, pricing strategies, and inventory rules are encapsulated in the domain layer
- Minimizes impact radius when business requirements evolve in complex systems
- Establishes a Ubiquitous Language between domain experts and developers, crucial for complex domain modeling

### 3. Scalability and Maintainability

- **Dependency Inversion**: Infrastructure depends on domain, making database or external service changes easier
- **Testability**: Each layer can be tested independently
- **Progressive Migration**: Easy transition from current In-Memory storage to real databases

## Current Implementation

This implementation showcases how DDD handles the complexity inherent in services like e-commerce platforms, financial systems, or healthcare applications.

### Layer Structure

```
src/
├── domain/               # Core business logic
│   ├── entities/        # Product, CartItem (Business objects)
│   ├── aggregates/      # Cart (Consistency boundary management)
│   ├── value-objects/   # Money (Immutable value objects)
│   └── repositories/    # IProductRepository, ICartRepository (Interfaces)
│
├── application/         # Application services
│   ├── server/         # ProductService, CartService (Server business logic)
│   └── client/         # ProductClientService, CartClientService (API clients)
│
├── infrastructure/      # Technical implementations
│   └── repositories/   # InMemoryProductRepository, InMemoryCartRepository
│
├── presentation/        # UI layer
│   └── components/     # ProductCard, CartDrawer, Header (React components)
│
└── app/
    └── api/            # API endpoints
        └── _container.ts  # Dependency injection container
```

### Key Design Principles

#### 1. Dependency Injection

```typescript
// Service instantiation in _container.ts
const productRepository = new InMemoryProductRepository();
const productService = new ProductService(productRepository);
```

- Services depend on interfaces, making implementation swapping easy
- Enables Mock object injection during testing

#### 2. Domain Isolation

```typescript
// Domain entities have no external dependencies
export class Product {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly price: Money,
    // ...
  ) {}
}
```

#### 3. Aggregate Pattern

```typescript
// Cart ensures consistency of CartItems
export class Cart {
  addItem(product: Product, quantity: number): void {
    // Apply business rules
    const existingItem = this.findItem(product.id);
    if (existingItem) {
      existingItem.updateQuantity(existingItem.quantity + quantity);
    } else {
      this.items.push(new CartItem(product, quantity));
    }
  }
}
```

#### 4. Value Objects

```typescript
// Money is an immutable object encapsulating currency and amount
export class Money {
  constructor(
    public readonly amount: number,
    public readonly currency: string = 'USD',
  ) {}

  multiply(factor: number): Money {
    return new Money(this.amount * factor, this.currency);
  }
}
```

### API Design

RESTful API endpoints demonstrate how complex business operations are orchestrated through domain services:

- **Product Queries**: `GET /api/products` - Supports category filtering
- **Cart Management**:
  - `GET /api/cart` - Get user's cart
  - `POST /api/cart` - Add product
  - `PUT /api/cart/items/[productId]` - Update quantity
  - `DELETE /api/cart/items/[productId]` - Remove product

User identification is handled via `x-user-id` header, defaulting to 'anonymous'.

### Frontend Integration

API calls through client services:

```typescript
// Usage in React components
const productService = new ProductClientService();
const products = await productService.getAllProducts();
```

## Advantages and Trade-offs

### Advantages for Complex Systems

- ✅ Clear encapsulation of intricate business logic
- ✅ Manages complexity through bounded contexts and aggregates
- ✅ Testability and maintainability in large-scale applications
- ✅ Flexible response to infrastructure changes
- ✅ Frontend/backend code sharing in full-stack environments
- ✅ Scales with progressive complexity growth

### Trade-offs

- ⚠️ Initial setup complexity justified by long-term benefits in complex domains
- ⚠️ Overkill for simple CRUD applications without complex business rules
- ⚠️ Additional abstraction layers that pay dividends as complexity grows

## Future Development

Evolution paths for handling increasing complexity:

1. **Database Integration**: Migration from In-Memory to PostgreSQL/MongoDB for production-scale data
2. **Event Sourcing**: Audit trails and temporal queries through domain events
3. **CQRS Pattern**: Optimized read/write models for complex query requirements
4. **Microservices Transition**: Service decomposition along bounded context lines
5. **Saga Pattern**: Complex distributed transactions across aggregates
6. **Domain Events**: Inter-aggregate communication for complex workflows

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The application runs at http://localhost:3000
