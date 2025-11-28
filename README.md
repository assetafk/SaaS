# SaaS Task Manager

Kanban-style task management system with real-time collaboration and payments.

## Tech Stack

- **Backend**: Node.js + Express + TypeScript + Prisma
- **Frontend**: React + TypeScript + Vite
- **Database**: PostgreSQL
- **Docker**: Containerized setup

## Project Structure

```
├── backend/     # Node.js + Express API
├── frontend/    # React application
└── docker/      # Docker configurations
```

## Getting Started

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL (or use Docker)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

3. Set up environment variables (see .env.example files)

4. Run with Docker:
   ```bash
   cd docker && docker-compose up
   ```

Or run locally:
   ```bash
   # Backend
   cd backend && npm run dev
   
   # Frontend
   cd frontend && npm run dev
   ```

