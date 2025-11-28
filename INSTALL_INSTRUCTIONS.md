# Инструкция по установке зависимостей

## ⚠️ ВАЖНО: Это Node.js проект, не Python!

`requirements.txt` содержит **npm пакеты** (Node.js), а не Python пакеты.

## Правильная установка

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

### Или используйте скрипт установки:
```bash
./install.sh
```

## Что НЕ делать

❌ **НЕ используйте:**
```bash
pip install -r requirements.txt  # Это для Python, не работает!
```

✅ **Используйте:**
```bash
npm install  # В папке backend или frontend
```

## Быстрая установка всех зависимостей

```bash
# Backend
cd backend && npm install && cd ..

# Frontend
cd frontend && npm install && cd ..
```

## После установки

1. **Backend:**
   ```bash
   cd backend
   npm run prisma:generate
   ```

2. **Настройте .env файлы** (см. SETUP.md)

3. **Запустите проект:**
   ```bash
   # Backend (в одном терминале)
   cd backend && npm run dev
   
   # Frontend (в другом терминале)
   cd frontend && npm run dev
   ```

