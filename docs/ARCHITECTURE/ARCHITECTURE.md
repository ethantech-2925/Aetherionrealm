# Backend Architecture

## Overview

This document outlines the backend architecture for the cultivation RPG game, focusing on scalability, maintainability, and security.

## Technology Stack

- **Runtime**: Node.js 20+
- **Web Framework**: Fastify
- **Database**: PostgreSQL 15+
- **ORM**: Prisma ORM
- **Validation**: Zod
- **Authentication**: JWT with refresh tokens
- **Message Queue**: Redis (for async operations)
- **Cache**: Redis (for session data)

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend Layer                            │
│                    (Phaser/React)                              │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Gateway (Load Balancer)                │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Layer (Fastify)                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐           │
│  │ Auth Service│  │ Game Service│  │ Economy      │           │
│  │  (JWT)      │  │  (Combat)   │  │  (Items)     │           │
│  └─────────────┘  └─────────────┘  └─────────────┘           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Data Layer (Prisma + PostgreSQL)            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐           │
│  │ Users       │  │ Game        │  │ Economy      │           │
│  │  Entities   │  │  Entities   │  │  Entities   │           │
│  └─────────────┘  └─────────────┘  └─────────────┘           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    External Services                          │
│  - Storage (S3/Azure)   - Email Service   - Analytics        │
└─────────────────────────────────────────────────────────────┘
```

## Key Design Principles

1. **Separation of Concerns**: Each service handles specific domains
2. **IDempotency**: All write operations are idempotent
3. **Validation**: All external input validated at route level
4. **Audit Trail**: All state changes logged
5. **Security**: Zero trust architecture, least privilege access

## Component Responsibilities

### Authentication Service
- User registration and login
- JWT token generation (access + refresh)
- Password hashing (bcrypt)
- Session management
- Rate limiting on auth endpoints

### Game Service
- Character creation and management
- Combat calculations
- Skill progression
- Inventory management
- Quest system

### Economy Service
- Currency definition and management
- Item trading
- Marketplaces
- Reward distribution
- Transaction logging

### Persistence Layer
- Database migrations
- Data validation
- Backup and recovery procedures

## Deployment Strategy

- **Development**: Docker Compose for local development
- **Staging**: Production-like environment
- **Production**: Kubernetes with auto-scaling
- **CI/CD**: GitHub Actions for automated testing and deployment

## Error Handling

- Structured error responses
- Graceful degradation
- Comprehensive logging
- Circuit breaker pattern for external services

