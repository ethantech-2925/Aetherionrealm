#!/bin/bash

# Game Server Setup Script
# This script initializes the development environment

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  Game Server Setup Script${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# Check if running as root
if [ "$(id -u)" -eq 0 ]; then
    echo -e "${YELLOW}Warning: Running as root. Please run as a normal user.${NC}"
    echo ""
fi

# Create directories
echo -e "${GREEN}[1/5] Creating directories...${NC}"
mkdir -p logs
mkdir -p data
mkdir -p uploads
mkdir -p node_modules
mkdir -p dist

echo ""

# Create database
echo -e "${GREEN}[2/5] Setting up database...${NC}"
npx prisma init --name game_db --adapter postgres

# Create .env file from template
echo -e "${GREEN}[3/5] Copying .env.example...${NC}"
cp .env.example .env

# Install dependencies
echo -e "${GREEN}[4/5] Installing dependencies...${NC}"
npm install

# Run migrations
echo -e "${GREEN}[5/5] Running database migrations...${NC}"
npx prisma migrate dev --force

# Start server
echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  Setup Complete!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo "  1. Copy .env.example to .env and configure your values"
echo "  2. Make sure PostgreSQL is running on localhost:5432"
echo "  3. Run: npm run dev to start the server"
echo ""

# Display service ports
echo -e "${GREEN}Service Ports:${NC}"
echo "  - API Server: http://localhost:3000"
echo "  - Database:   localhost:5432"
echo "  - Redis:     localhost:6379"
echo "  - Logs:      logs/"
echo "  - Data:      data/"
echo "  - Uploads:    uploads/"
echo ""
