# Database Schema

## Technology

- **Database**: PostgreSQL 15+
- **ORM**: Prisma ORM
- **Connection**: Pool size configurable, max connections 20

## Prisma Schema

```prisma
// prismadb/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// Core Types
enum UserRole {
  USER
  ADMIN
  MODERATOR
}

enum GameType {
  RPG
  MOBA
  MMORPG
}

enum Difficulty {
  BEGINNER
  INTERMEDIATE
  ADVANCED
  EXPERT
}

enum Region {
  ASIA
  EUROPE
  AMERICA
  OCEANIA
}

// User Model
model User {
  id            String    @id @default(uuid())
  email         String    @unique
  passwordHash  String
  firstName     String?
  lastName      String?
  avatarUrl     String?
  role          UserRole  @default(USER)
  region        Region     @default(ASIA)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  isActive      Boolean    @default(true)
  
  // Relationships
  characters    Character[]
  guilds        GuildMembership[]
  quests        QuestAssignment[]
  transactions  Transaction[]
  
  @@index([email])
}

// Character Model
model Character {
  id            String    @id @default(uuid())
  userId        String    @unique
  name          String
  level         Int       @default(1)
  experience    Int       @default(0)
  realm         String    @default("BEGINNER")
  subRealm      String?
  reputation    Int       @default(0)
  stats         Json       // { strength, agility, vitality, etc. }
  inventory     Json
  equipment     Json
  currentQuests Quest[]
  guild         String?
  
  user          User       @relation(fields: [userId], references: [id])
  quests        QuestAssignment[]
  
  @@index([userId])
  @@index([realm])
}

// Economy Models
model Currency {
  id          String    @id @default(uuid())
  name        String    @unique
  symbol      String
  type        CurrencyType @default(MONEY)
  display     String
  baseValue   Int
  multiplier  Float
  minAmount   Int
  maxAmount   Int
  
  transactions Transaction[]
}

model Item {
  id          String    @id @default(uuid())
  name        String    @unique
  description String?
  currency    String
  quantity    Int       @default(0)
  rarity      Rarity     @default(RARE)
  category    ItemType?
  tradeable   Boolean    @default(true)
  
  // Inventory reference
  inventory   InventoryItem[]
  
  // Quest items
  quests      QuestItem[]
}

model Transaction {
  id          String    @id @default(uuid())
  userId      String
  type        TransactionType @default(RESOURCE)
  amount      Int
  currency    String
  description String?
  metadata    Json
  timestamp   DateTime  @default(now())
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  
  user         User      @relation(fields: [userId], references: [id])
  
  @@index([userId])
  @@index([timestamp])
}

model Quest {
  id          String    @id @default(uuid())
  name        String    @unique
  description String
  difficulty  Difficulty @default(BEGINNER)
  region       Region     @default(ASIA)
  requirements Json
  rewards      Json
  status      QuestStatus @default(LOCKED)
  active       Boolean    @default(false)
  
  creator      String
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  
  // Relationships
  assignments QuestAssignment[]
}

model QuestAssignment {
  id          String    @id @default(uuid())
  questId     String
  userId      String
  progress    Int
  completed   Boolean    @default(false)
  completedAt  DateTime?
  
  quest        Quest      @relation(fields: [questId], references: [id])
  user         User       @relation(fields: [userId], references: [id])
  
  @@index([questId])
  @@index([userId])
}

model GuildMembership {
  id          String    @id @default(uuid())
  guildId     String
  userId      String
  role        UserRole    @default(MEMBER)
  joinedAt    DateTime    @default(now())
  leftAt      DateTime?
  
  guild        Guild       @relation(fields: [guildId], references: [id])
  user         User       @relation(fields: [userId], references: [id])
}

model Guild {
  id          String    @id @default(uuid())
  name        String    @unique
  description String?
  region       Region     @default(ASIA)
  founderId    String
  members     GuildMembership[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  
  @@index([name])
}

model InventoryItem {
  id          String    @id @default(uuid())
  itemId      String
  quantity    Int
  reservedBy   String?
  
  item         Item       @relation(fields: [itemId], references: [id])
  owner        User       @relation(fields: [reservedBy], references: [id])
}

model QuestItem {
  id          String    @id @default(uuid())
  questId     String
  itemId      String
  quantity    Int
  completed   Boolean    @default(false)
  
  quest        Quest      @relation(fields: [questId], references: [id])
  item         Item       @relation(fields: [itemId], references: [id])
}

enum CurrencyType {
  MONEY
  CRAFTING
  REPUTATION
  EXPRESSION
}

enum ItemType {
  WEAPON
  ARMOR
  ACCESSORY
  CONSUMABLE
  RECIPE
}

enum Rarity {
  COMMON
  UNCOMMON
  RARE
  EPIC
  LEGENDARY
}

enum TransactionType {
  RESOURCE
  CRAFTING
  TRADING
  REWARD
  PENALTY
}

enum QuestStatus {
  LOCKED
  ACTIVE
  COMPLETED
  FAILED
}
```

## Database Migration Strategy

1. **Initial Setup**: Run `npx prisma migrate dev`
2. **Environment**: Use `DATABASE_URL` for connection string
3. **Backup**: Automatic daily snapshots to S3
4. **Migration**: All changes go through migrations
5. **Rollback**: Full rollback capability for migrations

## Performance Considerations

- Connection pooling enabled
- Indexes on frequently queried fields
- Query optimization for high-traffic endpoints
- Caching layer for read-heavy operations
