# Date Ideas

Приватный сайт с идеями для свиданий на двоих. Идеи хранятся в виде карточек (название, место, описание) и отображаются в горизонтальной ленте с прокруткой. Регистрации нет — только вход под заранее созданными аккаунтами.

## Возможности

- Вход (JWT), без публичной регистрации — доступ только для тех, кому вручную созданы аккаунты
- Лента идей — горизонтальная прокрутка с точками-индикаторами, переключение фона (градиент/обычный)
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

3. Создай двух пользователей (регистрации в интерфейсе нет специально):
```bash
docker compose exec -it backend python -m app.seed
```
Скрипт спросит имя и пароль для каждого из двух аккаунтов (минимум 8 символов). Пароль вводится обычным текстом (виден на экране) — это осознанный компромисс ради надёжной работы через `docker exec`.

4. Проверь:
- backend: http://localhost:8000/api/health
- документация API: http://localhost:8000/docs
- frontend: http://localhost:5173

Погасить:
```bash
docker compose down
```

## Запуск без Docker

**База данных**
```bash
psql -U <user> -d <db> -h localhost -f db/init.sql
```

**Backend**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m app.seed
uvicorn app.main:app --reload --port 8000
```
Переменные окружения — в `backend/.env` (`DATABASE_URL`, `JWT_SECRET`, `PASSWORD_PEPPER`, `FRONTEND_ORIGIN`).

**Frontend**
```bash
cd frontend
npm install
npm run dev
```
Переменные окружения — в `frontend/.env` (`VITE_API_URL`).
