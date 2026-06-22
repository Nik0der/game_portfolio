# Game Portfolio — React Fullstack

Это полноценная структура как для fullstack-работы:

```text
game_portfolio_react_fullstack
├── frontend       # React + Vite
├── backend        # Express API
├── shared         # общие схемы/описание данных
├── docs           # инструкции
├── builds         # локальные билды игр
└── university_projects
```

## Установка

В корневой папке:

```bash
npm install
npm run install:all
```

Или отдельно:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Запуск

Вариант 1 — двумя терминалами:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

Вариант 2 — из корня:

```bash
npm install
npm run install:all
npm run dev
```

## Адреса

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

API:

```text
GET  /api/projects
GET  /api/projects?category=game
GET  /api/projects?category=technical
GET  /api/projects/stats
GET  /api/projects/:id
POST /api/contact
POST /api/upload/build
```

## Где менять проекты

```text
backend/src/data/projects.json
```

## Где ключи

```text
backend/.env.example
frontend/.env.example
```

Скопируй в `.env` и вставь реальные данные. `.env` не заливать на GitHub.

## Куда класть билды

```text
builds/ShadowsOfTheNav
builds/MemeTavern
builds/MobilePlatformer
builds/DigitalCircusClicker
```

## Куда класть вузовские проекты

```text
university_projects
```
