# Деплой

## Простая схема

Frontend:
- Netlify
- Vercel
- GitHub Pages

Backend:
- Render
- Railway
- VPS

## Важно

Если frontend и backend на разных доменах, поменяй:

```text
frontend/.env
VITE_API_URL=https://your-backend-url.com/api
```

И на backend:

```text
backend/.env
CLIENT_URL=https://your-frontend-url.com
```

## Для первого показа

Можно вообще не деплоить backend, а показать локально.
Но для нормального портфолио лучше:
- frontend залить на Netlify;
- backend залить на Render;
- билды игр держать на itch.io.
