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

# Technology Stack – Web Cultivation Game

## 1. Project Platform

The project will be developed as an HTML5 Web Game.

Players can access the game directly through modern web browsers without installing a separate game client.

Supported browsers:
- Google Chrome
- Microsoft Edge
- Mozilla Firefox

## 2. Core Technologies

| Component | Technology | Responsibility |
|---|---|---|
| Programming Language | TypeScript | Main development language |
| Build Tool | Vite | Development server and production build |
| 2D Game Engine | Phaser 3 | 2D combat, characters, animations |
| 2.5D Rendering | Three.js | 2.5D world, camera and environments |
| Backend | Node.js | Server-side game logic |
| Multiplayer | WebSocket | Real-time communication |
| Database | PostgreSQL | Persistent player data |

## 3. Rendering Architecture

### Phaser 3
Responsible for:
- 2D combat scenes.
- Character sprites.
- Combat animations.
- Hitboxes and collision detection.
- 2D skill effects.

### Three.js
Responsible for:
- 2.5D exploration world.
- Environmental rendering.
- Camera and perspective.
- World objects and visual depth.

Phaser and Three.js must operate as separate rendering systems while sharing common game data and gameplay logic.

## 4. Shared Game Core

The project must maintain a shared game logic layer independent of rendering engines.

Core systems:
- Character System
- Cultivation System
- Gu System
- Inventory System
- Skill System
- Combat Data
- Save/Load System

## 5. Development Principles

1. Use TypeScript throughout the project.
2. Keep gameplay logic separate from rendering logic.
3. Use modular architecture.
4. Avoid unnecessary dependencies.
5. Design systems to support future multiplayer.
6. Keep all important game data structured and maintainable.
7. Every major module must be independently testable.

## 6. Initial Development Goal

Build a stable web game foundation before implementing complete gameplay features.

The first milestone is a playable technical prototype containing:
- A working web client.
- A basic 2.5D exploration scene.
- A controllable character.
- A basic 2D combat scene.
- Shared character data.
- A successful production build.

## 7. Technology Decision

**Approved initial technology direction:**

TypeScript + Vite + Phaser 3 + Three.js.

Backend and multiplayer technologies will be integrated in later development milestones.
