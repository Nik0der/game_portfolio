const TELEGRAM_API = "https://api.telegram.org";

export function getTelegramConfig() {
  return {
    token: process.env.TELEGRAM_BOT_TOKEN || "",
    chatId: process.env.TELEGRAM_CHAT_ID || ""
  };
}

export function isTelegramConfigured() {
  const { token, chatId } = getTelegramConfig();
  return Boolean(token && chatId && token !== "PASTE_BOT_TOKEN_HERE" && chatId !== "PASTE_CHAT_ID_HERE");
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function formatContactMessage({ name, email, message, createdAt }) {
  return [
    "🎮 <b>Новое сообщение с портфолио</b>",
    "",
    `👤 <b>Имя:</b> ${escapeHtml(name)}`,
    `📧 <b>Email:</b> ${escapeHtml(email)}`,
    createdAt ? `🕒 <b>Время:</b> ${escapeHtml(createdAt)}` : "",
    "",
    "💬 <b>Сообщение:</b>",
    escapeHtml(message)
  ].filter(Boolean).join("\n");
}

export async function sendTelegramMessage(text, options = {}) {
  const { token, chatId } = getTelegramConfig();

  if (!isTelegramConfigured() && !options.chatId) {
    const error = new Error("Telegram bot is not configured");
    error.code = "TELEGRAM_NOT_CONFIGURED";
    throw error;
  }

  const response = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: options.chatId || chatId,
      text,
      parse_mode: options.parseMode || "HTML",
      disable_web_page_preview: options.disableWebPagePreview ?? true
    })
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok || !result.ok) {
    throw new Error(result.description || `Telegram API error: ${response.status}`);
  }

  return result;
}
