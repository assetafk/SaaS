# Инструкция по настройке проекта

## Быстрый старт

### 1. Установка зависимостей

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Настройка переменных окружения

#### Backend (.env)
Скопируйте `backend/.env.example` в `backend/.env` и заполните:

```env
# Server
PORT=3000
NODE_ENV=development
API_PREFIX=/api/v1

# Database (для локального запуска)
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/saas_task_manager?schema=public"

# JWT (сгенерируйте свои секретные ключи!)
JWT_ACCESS_SECRET=your-super-secret-access-key-change-in-production-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-in-production-min-32-chars
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# App
APP_URL=http://localhost:3000
FRONTEND_URL=http://localhost:5173
CORS_ORIGIN=http://localhost:5173
```

#### Frontend (.env)
Создайте `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_APP_NAME=SaaS Task Manager
```

### 3. Настройка базы данных

#### Вариант A: Локальный PostgreSQL

1. Установите PostgreSQL локально
2. Создайте базу данных:
   ```sql
   CREATE DATABASE saas_task_manager;
   ```
3. Запустите миграции:
   ```bash
   cd backend
   npx prisma migrate dev --name init
   ```

#### Вариант B: Docker (рекомендуется)

1. Создайте `docker/.env.docker`:
   ```env
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=postgres
   POSTGRES_DB=saas_task_manager
   POSTGRES_PORT=5432
   
   BACKEND_PORT=3000
   FRONTEND_PORT=5173
   NODE_ENV=development
   
   JWT_ACCESS_SECRET=your-super-secret-access-key-change-in-production-min-32-chars
   JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-in-production-min-32-chars
   JWT_ACCESS_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   
   FRONTEND_URL=http://localhost:5173
   VITE_API_URL=http://localhost:3000/api/v1
   ```

2. Запустите Docker Compose:
   ```bash
   cd docker
   docker-compose up -d
   ```

3. Запустите миграции:
   ```bash
   cd ../backend
   npx prisma migrate dev --name init
   ```

### 4. Запуск проекта

#### Локальный запуск (без Docker)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

#### Запуск через Docker

```bash
cd docker
docker-compose up
```

### 5. Проверка работы

- Backend: http://localhost:3000/health
- Frontend: http://localhost:5173
- API: http://localhost:3000/api/v1/auth/register

## API Endpoints

### Аутентификация

- `POST /api/v1/auth/register` - Регистрация
- `POST /api/v1/auth/login` - Вход
- `POST /api/v1/auth/refresh` - Обновление токена
- `GET /api/v1/auth/me` - Текущий пользователь (требует токен)
- `POST /api/v1/auth/logout` - Выход (требует токен)

### Пример запроса регистрации:

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

## Полезные команды

### Prisma

```bash
# Генерация Prisma Client
npm run prisma:generate

# Создание миграции
npm run prisma:migrate

# Открыть Prisma Studio (GUI для БД)
npm run prisma:studio
```

### Docker

```bash
# Остановить контейнеры
docker-compose down

# Остановить и удалить volumes (очистить БД)
docker-compose down -v

# Просмотр логов
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

## Структура проекта

```
SaaS ready/
├── backend/              # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── controllers/  # Контроллеры
│   │   ├── middleware/   # Middleware (auth, roles, validation)
│   │   ├── routes/       # Маршруты
│   │   ├── services/     # Бизнес-логика
│   │   ├── types/        # TypeScript типы
│   │   └── utils/        # Утилиты
│   └── prisma/           # Prisma schema и миграции
│
├── frontend/             # React + TypeScript + Vite
│   └── src/
│       ├── components/   # React компоненты
│       ├── services/     # API сервисы
│       ├── store/        # Zustand stores
│       └── types/        # TypeScript типы
│
└── docker/               # Docker конфигурации
    ├── docker-compose.yml
    ├── Dockerfile.backend
    └── Dockerfile.frontend
```

## Следующие шаги

1. ✅ Аутентификация с JWT (access + refresh токены)
2. ✅ Роли (admin, user)
3. ✅ Middleware для защиты API
4. ⏳ Приглашения в рабочие пространства
5. ⏳ Рабочие пространства (workspaces)
6. ⏳ Kanban доски и задачи
7. ⏳ Real-time обновления
8. ⏳ Платежи

