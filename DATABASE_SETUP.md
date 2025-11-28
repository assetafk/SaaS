# Настройка базы данных

## Вариант 1: Использование Docker (Рекомендуется)

### Запуск PostgreSQL через Docker:

```bash
cd docker
docker-compose up -d postgres
```

Это запустит PostgreSQL контейнер. DATABASE_URL уже настроен в docker-compose.yml.

### Затем запустите миграции:

```bash
cd ../backend
npm run prisma:migrate
```

---

## Вариант 2: Локальный PostgreSQL

### 1. Убедитесь, что PostgreSQL запущен:

```bash
# Проверка статуса
pg_isready

# Или запустите PostgreSQL (зависит от вашей установки)
brew services start postgresql@15  # для Homebrew
# или
sudo systemctl start postgresql    # для Linux
```

### 2. Создайте базу данных:

```bash
# Подключитесь к PostgreSQL
psql postgres

# Создайте базу данных
CREATE DATABASE saas_task_manager;

# Создайте пользователя (если нужно)
CREATE USER postgres WITH PASSWORD 'postgres';
GRANT ALL PRIVILEGES ON DATABASE saas_task_manager TO postgres;

# Выйдите
\q
```

### 3. Обновите .env файл:

Убедитесь, что в `backend/.env` правильный DATABASE_URL:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/saas_task_manager?schema=public"
```

Измените `postgres:postgres` на ваши реальные username:password.

### 4. Запустите миграции:

```bash
cd backend
npm run prisma:migrate
```

---

## Проверка подключения

```bash
# Проверка через Prisma
cd backend
npx prisma db pull

# Или через psql
psql -h localhost -U postgres -d saas_task_manager
```

---

## Если возникли проблемы

### Ошибка: "database does not exist"
Создайте базу данных (см. выше).

### Ошибка: "password authentication failed"
Проверьте username и password в DATABASE_URL.

### Ошибка: "connection refused"
Убедитесь, что PostgreSQL запущен:
```bash
pg_isready
```

