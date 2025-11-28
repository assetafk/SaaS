# Swagger API Documentation

## ✅ Установлено и настроено

Swagger UI успешно установлен и настроен для вашего API.

## 🚀 Использование

### 1. Запустите сервер:

```bash
cd backend
npm run dev
```

### 2. Откройте Swagger UI:

Откройте в браузере: **http://localhost:3000/api-docs**

### 3. JSON спецификация:

Доступна по адресу: **http://localhost:3000/api-docs.json**

## 📚 Документированные endpoints

### Auth (Аутентификация)
- `POST /api/v1/auth/register` - Регистрация нового пользователя
- `POST /api/v1/auth/login` - Вход в систему
- `POST /api/v1/auth/refresh` - Обновление токена
- `GET /api/v1/auth/me` - Получить текущего пользователя (требует авторизации)
- `POST /api/v1/auth/logout` - Выход (требует авторизации)

### Users (Пользователи)
- `GET /api/v1/users/profile` - Получить профиль пользователя (требует авторизации)

### Health
- `GET /health` - Проверка работоспособности сервера

## 🔐 Авторизация в Swagger

1. Зарегистрируйтесь или войдите через `/api/v1/auth/login`
2. Скопируйте `accessToken` из ответа
3. В Swagger UI нажмите кнопку **"Authorize"** (🔒 вверху справа)
4. Вставьте токен в формате: `Bearer YOUR_TOKEN` или просто `YOUR_TOKEN`
5. Нажмите **"Authorize"** и **"Close"**
6. Теперь все защищенные endpoints будут работать с вашим токеном

## 🎯 Особенности

- ✅ Интерактивная документация
- ✅ Возможность тестировать API прямо в браузере
- ✅ Автоматическая валидация запросов
- ✅ Описание всех параметров и ответов
- ✅ Примеры запросов и ответов
- ✅ Поддержка JWT авторизации

## 📝 Добавление новых endpoints

Чтобы добавить документацию для нового endpoint, добавьте Swagger аннотации перед роутом:

```typescript
/**
 * @swagger
 * /api/v1/your-endpoint:
 *   get:
 *     summary: Описание endpoint
 *     tags: [YourTag]
 *     security:
 *       - bearerAuth: []  # Если требует авторизации
 *     responses:
 *       200:
 *         description: Успешный ответ
 */
router.get('/your-endpoint', yourController);
```

## 🔧 Конфигурация

Конфигурация Swagger находится в `src/config/swagger.ts`

Можно изменить:
- Название API
- Описание
- Серверы
- Схемы данных
- Стили

