# API Documentation

## Overview

This document lists all public API endpoints for the backend services.

## Base URL

```
https://api.game-server.com/v1
```

## Authentication

All protected endpoints require JWT authentication.

```
Authorization: Bearer <access_token>
```

## Endpoints

### Authentication Endpoints

#### POST /auth/register
Register a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "secure_password",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "John Doe",
  "token": "access_token",
  "refresh_token": "refresh_token"
}
```

#### POST /auth/login
Authenticate and receive JWT tokens.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "secure_password"
}
```

**Response (200 OK):**
```json
{
  "access_token": "jwt_access_token",
  "refresh_token": "jwt_refresh_token",
  "token_type": "Bearer",
  "expires_in": 3600
}
```

#### POST /auth/logout
Invalidate access token.

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response (200 OK):**
```json
{
  "message": "Logged out successfully"
}
```

### User Endpoints

#### GET /users/me
Get current user information.

**Response (200 OK):**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "USER",
  "level": 10,
  "last_login": "2024-01-01T00:00:00Z"
}
```

#### GET /users/me/characters
Get all characters for the current user.

**Response (200 OK):**
```json
{
  "characters": [
    {
      "id": "uuid",
      "name": "Hero",
      "level": 10,
      "realm": "BEGINNER",
      "stats": {
        "strength": 15,
        "agility": 10
      }
    }
  ]
}
```

#### PUT /users/me/characters/:id
Update character information.

**Request:**
```json
{
  "name": "New Name",
  "level": 11,
  "stats": {
    "strength": 20,
    "agility": 15
  }
}
```

**Response (200 OK):**
```json
{
  "id": "uuid",
  "name": "New Name",
  "level": 11,
  "stats": {
    "strength": 20,
    "agility": 15
  }
}
```

#### DELETE /users/me/characters/:id
Delete a character.

**Response (200 OK):**
```json
{
  "message": "Character deleted successfully"
}
```

### Game Endpoints

#### GET /games
List available games.

**Response (200 OK):**
```json
{
  "games": [
    {
      "id": "uuid",
      "name": "Cultivation Realm",
      "type": "RPG",
      "difficulty": "ADVANCED",
      "region": "ASIA",
      "active": true
    }
  ]
}
```

#### POST /games/:id/join
Join a game instance.

**Request:**
```json
{
  "gameId": "uuid",
  "nickname": "Player123"
}
```

**Response (200 OK):**
```json
{
  "gameId": "uuid",
  "name": "Player123",
  "realm": "BEGINNER",
  "joinedAt": "2024-01-01T00:00:00Z"
}
```

#### GET /games/:id/status
Get game instance status.

**Response (200 OK):**
```json
{
  "gameId": "uuid",
  "status": "PLAYING",
  "playerCount": 10,
  "maxPlayers": 100,
  "lastActivity": "2024-01-01T00:00:00Z"
}
```

#### POST /games/:id/quit
Quit from a game instance.

**Response (200 OK):**
```json
{
  "message": "Quit successfully"
}
```

### Economy Endpoints

#### GET /economy/currencies
List all currencies.

**Response (200 OK):**
```json
{
  "currencies": [
    {
      "id": "uuid",
      "name": "Gold",
      "symbol": "G",
      "type": "MONEY",
      "baseValue": 1
    }
  ]
}
```

#### GET /economy/items
List all items.

**Response (200 OK):**
```json
{
  "items": [
    {
      "id": "uuid",
      "name": "Iron Sword",
      "currency": "G",
      "rarity": "RARE",
      "category": "WEAPON"
    }
  ]
}
```

#### POST /economy/transactions
Create a transaction.

**Request:**
```json
{
  "userId": "uuid",
  "type": "RESOURCE",
  "amount": 100,
  "currency": "G",
  "description": "Purchased sword"
}
```

**Response (200 OK):**
```json
{
  "transactionId": "uuid",
  "userId": "uuid",
  "type": "RESOURCE",
  "amount": 100,
  "currency": "G",
  "status": "SUCCESS"
}
```

### Quest Endpoints

#### GET /quests
List all available quests.

**Response (200 OK):**
```json
{
  "quests": [
    {
      "id": "uuid",
      "name": "First Steps",
      "description": "Complete your first quest",
      "difficulty": "BEGINNER",
      "status": "ACTIVE"
    }
  ]
}
```

#### GET /quests/:id
Get quest details.

**Response (200 OK):**
```json
{
  "id": "uuid",
  "name": "First Steps",
  "description": "Complete your first quest",
  "requirements": {
    "level": 1,
    "experience": 100
  },
  "rewards": {
    "experience": 100,
    "currency": 100
  }
}
```

#### POST /quests/:id/accept
Accept a quest.

**Response (200 OK):**
```json
{
  "questId": "uuid",
  "status": "ACCEPTED",
  "progress": 0
}
```

#### POST /quests/:id/complete
Complete a quest.

**Request:**
```json
{
  "questId": "uuid",
  "progress": 1,
  "completedAt": "2024-01-01T00:00:00Z"
}
```

**Response (200 OK):**
```json
{
  "questId": "uuid",
  "status": "COMPLETED",
  "rewards": {
    "experience": 100,
    "currency": 100
  }
}
```

### Error Responses

All errors follow this format:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Error message",
    "details": {
      "field": "field_name",
      "error": "Error description"
    }
  },
  "requestId": "uuid",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

## Rate Limiting

- **Auth endpoints**: 10 requests per minute
- **Game endpoints**: 60 requests per minute
- **Economy endpoints**: 100 requests per minute
- **Quest endpoints**: 120 requests per minute

## Versioning

API versions are included in the path:
- `/v1/` - Current version
- `/v2/` - Next version

## CORS

CORS configuration:
- Allowed origins: `https://game-client.example.com`
- Allowed methods: `GET, POST, PUT, DELETE, OPTIONS`
- Allowed headers: `Content-Type, Authorization, X-Requested-With`
