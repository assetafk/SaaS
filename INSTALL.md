# Инструкция по установке зависимостей

## Быстрая установка

### Вариант 1: Автоматическая установка (рекомендуется)

```bash
# Установка всех зависимостей одной командой
./install.sh
```

### Вариант 2: Ручная установка

#### Backend
```bash
cd backend
npm install
npm run prisma:generate
```

#### Frontend
```bash
cd frontend
npm install
```

## Список зависимостей

### Backend (Production)
- `@prisma/client` - Prisma ORM клиент
- `bcryptjs` - Хеширование паролей
- `cors` - CORS middleware
- `dotenv` - Загрузка переменных окружения
- `express` - Web framework
- `express-validator` - Валидация запросов
- `jsonwebtoken` - JWT токены
- `uuid` - Генерация UUID

### Backend (Development)
- `typescript` - TypeScript компилятор
- `tsx` - TypeScript executor
- `prisma` - Prisma CLI
- `@types/*` - TypeScript типы

### Frontend (Production)
- `react` - React библиотека
- `react-dom` - React DOM
- `react-router-dom` - Роутинг
- `axios` - HTTP клиент
- `zustand` - State management

### Frontend (Development)
- `vite` - Build tool
- `typescript` - TypeScript
- `eslint` - Линтер
- `@types/*` - TypeScript типы

## Системные требования

- **Node.js**: >= 18.0.0
- **npm**: >= 9.0.0
- **PostgreSQL**: >= 15.0 (или используйте Docker)
- **Docker**: >= 20.10 (опционально)

## Проверка версий

```bash
node --version  # Должно быть >= 18.0.0
npm --version   # Должно быть >= 9.0.0
```

## Установка через Docker (без установки зависимостей локально)

Если у вас установлен Docker, можете пропустить установку npm пакетов:

```bash
cd docker
docker-compose up
```

Docker автоматически установит все зависимости внутри контейнеров.

