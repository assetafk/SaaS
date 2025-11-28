#!/bin/bash

# Скрипт для установки всех зависимостей проекта
# SaaS Task Manager

set -e

echo "🚀 Установка зависимостей SaaS Task Manager"
echo "=========================================="
echo ""

# Проверка Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не установлен. Пожалуйста, установите Node.js >= 18.0.0"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Требуется Node.js >= 18.0.0. Текущая версия: $(node -v)"
    exit 1
fi

echo "✅ Node.js версия: $(node -v)"
echo "✅ npm версия: $(npm -v)"
echo ""

# Установка зависимостей Backend
echo "📦 Установка зависимостей Backend..."
cd backend
if [ ! -d "node_modules" ]; then
    npm install
    echo "✅ Backend зависимости установлены"
else
    echo "⚠️  node_modules уже существует, пропускаем..."
fi

# Генерация Prisma Client
echo "🔧 Генерация Prisma Client..."
npm run prisma:generate || echo "⚠️  Prisma Client уже сгенерирован"

cd ..

# Установка зависимостей Frontend
echo "📦 Установка зависимостей Frontend..."
cd frontend
if [ ! -d "node_modules" ]; then
    npm install
    echo "✅ Frontend зависимости установлены"
else
    echo "⚠️  node_modules уже существует, пропускаем..."
fi

cd ..

echo ""
echo "=========================================="
echo "✅ Все зависимости установлены!"
echo ""
echo "Следующие шаги:"
echo "1. Настройте .env файлы (см. SETUP.md)"
echo "2. Запустите миграции: cd backend && npm run prisma:migrate"
echo "3. Запустите проект:"
echo "   - Backend: cd backend && npm run dev"
echo "   - Frontend: cd frontend && npm run dev"
echo ""
echo "Или используйте Docker:"
echo "   cd docker && docker-compose up"
echo ""

