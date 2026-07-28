# Date Ideas

Сайт с идеями для свиданий. Идеи хранятся в виде карточек (название, место, описание) и отображаются в горизонтальной ленте с прокруткой.

## Возможности

- Регистрация и вход (JWT)
- Профиль пользователя с аватаром
- Лента идей — горизонтальная прокрутка с точками-индикаторами
- Кнопка «случайная идея» — сервер сам выбирает случайную карточку
- Создание, редактирование и удаление своих идей

## Стек

- **Backend:** Python, FastAPI, SQLAlchemy, PostgreSQL, JWT
- **Frontend:** React, Vite, React Router
- **DB:** PostgreSQL

## Структура

```
backend/    FastAPI-приложение
frontend/   React-приложение
db/         SQL-схема (init.sql)
```

## Запуск через Docker

1. Скопируй `.env.example` в `.env` и подставь свои значения:
```bash
cp .env.example .env
```

2. Собери и запусти:
```bash
docker compose up -d --build
```

3. Проверь:
- backend: http://localhost:8000/api/health
- документация API: http://localhost:8000/docs
- frontend: http://localhost:5173

Погасить:
```bash
docker compose down
```

## Запуск без Docker

**База данных**

Создать пользователя и базу в PostgreSQL, накатить схему:
```bash
psql -U <user> -d <db> -h localhost -f db/init.sql
```

**Backend**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
Переменные окружения — в `backend/.env` (`DATABASE_URL`, `JWT_SECRET`).

**Frontend**
```bash
cd frontend
npm install
npm run dev
```
Переменные окружения — в `frontend/.env` (`VITE_API_URL`).