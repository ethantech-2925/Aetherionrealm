# Game Backend API

A Fastify-based backend API for a 2D cultivation RPG game.

## Project Structure

```
gamewed3d/
├── prisma/
│   └── schema.prisma          # Prisma schema with all models
├── src/
│   ├── api/
│   │   ├── auth.ts            # Authentication routes
│   │   ├── characters.ts      # Character management routes
│   │   └── inventory.ts       # Inventory management routes
│   ├── shared/
│   │   ├── index.ts           # Shared exports
│   │   ├── dto.ts              # TypeScript DTOs
│   │   └── validation.ts       # Zod validation schemas
│   ├── index.ts                # Main Fastify server setup
│   └── main.ts                 # Alternative main entry point
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

## Prisma Schema

The schema includes:

- **User**: User accounts with email, password hash, and relationships
- **Character**: Player characters with stats and progression
- **Realm**: Game realms with levels and unlock conditions
- **CharacterStats**: Player stats (HP, MP, Strength, Agility, etc.)
- **InventoryItem**: Items in player inventory
- **Equipment**: Equipment slots and types
- **Skill**: Game skills with levels and categories
- **CharacterSkill**: Character skill relationships
- **ArenaMatch**: PvP match records
- **ArenaParticipant**: Match participants
- **MatchReward**: Rewards for matches
- **MatchRewardItem**: Individual reward items

## API Routes

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login

### Characters
- `POST /api/characters` - Create a new character
- `GET /api/characters` - Get all characters
- `GET /api/characters/:id` - Get character by ID
- `PUT /api/characters/:id` - Update character

### Inventory
- `GET /api/inventory` - Get inventory items
- `POST /api/inventory` - Add item to inventory
- `PUT /api/inventory/:itemId` - Update item
- `DELETE /api/inventory/:itemId` - Delete item

## Installation

1. Clone the repository
2. Copy `.env.example` to `.env` and configure your database URL
3. Install dependencies:
   ```bash
   npm install
   ```
4. Generate Prisma client:
   ```bash
   npx prisma generate
   ```
5. Run the server:
   ```bash
   npm run dev
   ```

## Development

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| DATABASE_URL | PostgreSQL connection string |
| JWT_SECRET | Secret for JWT token generation |
| JWT_EXPIRATION | Token expiration in milliseconds |
| PORT | Server port (default: 3000) |
| RATE_LIMIT_MAX_REQUESTS | Maximum requests per window |
| RATE_LIMIT_WINDOW_MS | Rate limit window in milliseconds |

## License

MIT