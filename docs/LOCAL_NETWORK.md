# Локальный показ на другом компьютере

IP твоего Mac сейчас: `192.168.31.50`

## Backend

```bash
cd ~/game_portfolio_react_fullstack/backend
npm run dev
```

Проверка с другого компьютера:

```text
http://192.168.31.50:5050/api/projects
```

## Frontend

Создай `frontend/.env.local`:

```env
VITE_API_URL=http://192.168.31.50:5050/api
```

Запуск:

```bash
cd ~/game_portfolio_react_fullstack/frontend
npm run dev -- --host 0.0.0.0
```

Открыть с другого компьютера:

```text
http://192.168.31.50:5173
```

## Для обычной работы на своём Mac

Можно удалить `.env.local` или поставить:

```env
VITE_API_URL=http://localhost:5050/api
```
