import { saveContactRequest } from "../services/contactService.js";
import { formatContactMessage, isTelegramConfigured, sendTelegramMessage } from "../services/telegramService.js";

const CONTACT_EMAIL = process.env.CONTACT_TO || "nikiblok29@gmail.com";
const TELEGRAM_URL = "https://t.me/Nikitakmenskii";

function normalizeText(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
}

export async function createContactRequest(req, res) {
  const name = normalizeText(req.body.name, 80);
  const email = normalizeText(req.body.email, 120);
  const message = normalizeText(req.body.message, 2000);

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, message: "Заполни имя, email и сообщение." });
  }

  if (!isEmail(email)) {
    return res.status(400).json({ ok: false, message: "Укажи корректный email." });
  }

  const saved = saveContactRequest({ name, email, message });

  if (!isTelegramConfigured()) {
    return res.status(202).json({
      ok: true,
      mode: "saved",
      message: "Сообщение сохранено локально. Telegram-бот пока не настроен.",
      requestId: saved.id,
      telegram: TELEGRAM_URL,
      email: CONTACT_EMAIL
    });
  }

  try {
    await sendTelegramMessage(formatContactMessage({ name, email, message, createdAt: saved.createdAt }));

    return res.status(201).json({
      ok: true,
      mode: "telegram",
      message: "Сообщение отправлено в Telegram.",
      requestId: saved.id
    });
  } catch (error) {
    console.error("Telegram send error:", error.message || error);

    return res.status(202).json({
      ok: true,
      mode: "saved",
      message: "Сообщение сохранено локально, но Telegram не ответил. Лучше продублировать напрямую.",
      requestId: saved.id,
      telegram: TELEGRAM_URL,
      email: CONTACT_EMAIL
    });
  }
}
