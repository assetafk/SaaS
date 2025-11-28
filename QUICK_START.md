# Быстрый старт

## ✅ Что уже сделано:

1. ✅ Зависимости установлены
2. ✅ `.env` файл создан
3. ✅ PostgreSQL запущен в Docker
4. ✅ База данных создана и синхронизирована

## 🚀 Запуск проекта

### 1. Backend (Terminal 1)

```bash
cd backend
npm run dev
```

Сервер запустится на http://localhost:3000

### 2. Frontend (Terminal 2)

```bash
cd frontend
npm run dev
```

Приложение откроется на http://localhost:5173

## 📝 Проверка работы

### Health Check
```bash
curl http://localhost:3000/health
```

### Регистрация пользователя
```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123",
    "firstName": "Test",
    "lastName": "User"
  }'
```

### Вход
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123"
  }'
```

## 🐳 Docker команды

### Запуск всех сервисов
```bash
cd docker
docker-compose up
```

### Остановка
```bash
cd docker
docker-compose down
```

### Просмотр логов
```bash
cd docker
docker-compose logs -f
```

## 🔧 Полезные команды

### Prisma Studio (GUI для БД)
```bash
cd backend
npm run prisma:studio
```

### Создание новой миграции
```bash
cd backend
npm run prisma:migrate
```

### Синхронизация схемы (без миграций)
```bash
cd backend
npx prisma db push
```

## 📚 Документация

- `SETUP.md` - Подробная инструкция по настройке
- `DATABASE_SETUP.md` - Настройка базы данных
- `INSTALL_INSTRUCTIONS.md` - Установка зависимостей

