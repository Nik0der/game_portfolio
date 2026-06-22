import { isTelegramConfigured, sendTelegramMessage } from "./telegramService.js";
import { addNote, listNotes, clearNotes, addTodo, listTodos, completeTodo, readContacts } from "./assistantStorage.js";

const TELEGRAM_API = "https://api.telegram.org";
let isStarted = false;
let offset = 0;
let pollingTimer = null;

function getConfig() {
  return {
    token: process.env.TELEGRAM_BOT_TOKEN || "",
    ownerChatId: String(process.env.TELEGRAM_CHAT_ID || "")
  };
}

function helpText() {
  return [
    "🤖 <b>Portfolio Assistant</b>",
    "",
    "/help — список команд",
    "/status — статус backend",
    "/contacts — последние заявки",
    "/latest — последняя заявка",
    "/note текст — сохранить заметку",
    "/notes — показать заметки",
    "/clear_notes — очистить заметки",
    "/todo текст — добавить задачу",
    "/todos — список задач",
    "/done номер — закрыть задачу",
    "/links — ссылки",
    "",
    "Форма сайта присылает заявки сюда."
  ].join("\n");
}

function formatContact(contact, index = 1) {
  return [
    `#${index} 📨 <b>${contact.name || "Без имени"}</b>`,
    `📧 ${contact.email || "нет email"}`,
    contact.createdAt ? `🕒 ${contact.createdAt}` : "",
    "",
    `${contact.message || ""}`
  ].filter(Boolean).join("\n");
}

async function handleCommand(text, chatId) {
  const clean = String(text || "").trim();

  if (!clean || clean === "/start" || clean === "/help") {
    return sendTelegramMessage(helpText(), { chatId });
  }

  if (clean === "/status") {
    return sendTelegramMessage([
      "✅ <b>Backend работает</b>",
      `🕒 ${new Date().toLocaleString("ru-RU")}`,
      "",
      "API: http://localhost:5050",
      "Frontend: http://localhost:5173",
      "Форма: POST /api/contact"
    ].join("\n"), { chatId });
  }

  if (clean === "/links") {
    return sendTelegramMessage([
      "🔗 <b>Ссылки</b>",
      "",
      "Telegram: https://t.me/Nikitakmenskii",
      "Email: nikiblok29@gmail.com",
      "GitHub: https://github.com/nikiblok29",
      "Локальный сайт: http://localhost:5173"
    ].join("\n"), { chatId });
  }

  if (clean === "/contacts" || clean === "/requests") {
    const contacts = readContacts(5);
    if (!contacts.length) return sendTelegramMessage("Пока заявок нет.", { chatId });
    return sendTelegramMessage(["📨 <b>Последние заявки</b>", "", ...contacts.map((c, i) => formatContact(c, i + 1))].join("\n\n────────────\n\n"), { chatId });
  }

  if (clean === "/latest") {
    const [latest] = readContacts(1);
    if (!latest) return sendTelegramMessage("Пока заявок нет.", { chatId });
    return sendTelegramMessage(formatContact(latest, 1), { chatId });
  }

  if (clean.startsWith("/note ")) {
    const noteText = clean.replace("/note ", "").trim();
    if (!noteText) return sendTelegramMessage("Напиши так: /note текст заметки", { chatId });
    const note = addNote(noteText);
    return sendTelegramMessage(`📝 Заметка сохранена:\n${note.text}`, { chatId });
  }

  if (clean === "/notes") {
    const notes = listNotes(10);
    if (!notes.length) return sendTelegramMessage("Заметок пока нет.", { chatId });
    return sendTelegramMessage(["📝 <b>Заметки</b>", "", ...notes.map((n, i) => `${i + 1}. ${n.text}`)].join("\n"), { chatId });
  }

  if (clean === "/clear_notes") {
    clearNotes();
    return sendTelegramMessage("🧹 Заметки очищены.", { chatId });
  }

  if (clean.startsWith("/todo ")) {
    const todoText = clean.replace("/todo ", "").trim();
    if (!todoText) return sendTelegramMessage("Напиши так: /todo задача", { chatId });
    const todo = addTodo(todoText);
    return sendTelegramMessage(`✅ Задача добавлена:\n${todo.text}`, { chatId });
  }

  if (clean === "/todos") {
    const todos = listTodos(15);
    if (!todos.length) return sendTelegramMessage("Задач пока нет.", { chatId });
    return sendTelegramMessage(["✅ <b>Задачи</b>", "", ...todos.map((t, i) => `${i + 1}. ${t.done ? "☑️" : "⬜"} ${t.text}`)].join("\n"), { chatId });
  }

  if (clean.startsWith("/done ")) {
    const num = Number(clean.replace("/done ", "").trim());
    const todo = completeTodo(num);
    if (!todo) return sendTelegramMessage("Не нашёл задачу с таким номером. Посмотри /todos", { chatId });
    return sendTelegramMessage(`☑️ Готово:\n${todo.text}`, { chatId });
  }

  return sendTelegramMessage("Не понял команду. Напиши /help", { chatId });
}

async function pollOnce() {
  const { token, ownerChatId } = getConfig();
  if (!isTelegramConfigured()) return;

  try {
    const response = await fetch(`${TELEGRAM_API}/bot${token}/getUpdates?timeout=25&offset=${offset}`);
    const data = await response.json();

    if (!data.ok) {
      console.error("Telegram getUpdates error:", data.description);
      return;
    }

    for (const update of data.result || []) {
      offset = update.update_id + 1;
      const message = update.message;
      if (!message?.text) continue;

      const chatId = String(message.chat.id);

      if (ownerChatId && chatId !== ownerChatId) {
        await sendTelegramMessage("Этот бот предназначен только для владельца портфолио.", { chatId });
        continue;
      }

      await handleCommand(message.text, chatId);
    }
  } catch (error) {
    console.error("Telegram assistant polling error:", error.message || error);
  }
}

async function loop() {
  await pollOnce();
  if (isStarted) pollingTimer = setTimeout(loop, 1000);
}

export function startTelegramAssistantBot() {
  if (isStarted) return;

  if (!isTelegramConfigured()) {
    console.log("Telegram assistant bot disabled: set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in backend/.env");
    return;
  }

  isStarted = true;
  console.log("Telegram assistant bot started");
  loop();
}

export function stopTelegramAssistantBot() {
  isStarted = false;
  if (pollingTimer) clearTimeout(pollingTimer);
}
