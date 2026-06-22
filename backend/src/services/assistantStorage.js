import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const statePath = path.join(__dirname, "..", "data", "assistant_state.json");
const contactsPath = path.join(__dirname, "..", "data", "contact_requests.json");

function ensureDir() {
  fs.mkdirSync(path.dirname(statePath), { recursive: true });
}

function defaultState() {
  return { notes: [], todos: [] };
}

export function readAssistantState() {
  ensureDir();
  if (!fs.existsSync(statePath)) return defaultState();

  try {
    return { ...defaultState(), ...JSON.parse(fs.readFileSync(statePath, "utf-8")) };
  } catch {
    return defaultState();
  }
}

export function writeAssistantState(state) {
  ensureDir();
  fs.writeFileSync(statePath, JSON.stringify(state, null, 2), "utf-8");
}

export function addNote(text) {
  const state = readAssistantState();
  const note = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    text: String(text || "").trim().slice(0, 1000)
  };
  state.notes.unshift(note);
  state.notes = state.notes.slice(0, 50);
  writeAssistantState(state);
  return note;
}

export function listNotes(limit = 10) {
  return readAssistantState().notes.slice(0, limit);
}

export function clearNotes() {
  const state = readAssistantState();
  state.notes = [];
  writeAssistantState(state);
}

export function addTodo(text) {
  const state = readAssistantState();
  const todo = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    done: false,
    text: String(text || "").trim().slice(0, 500)
  };
  state.todos.unshift(todo);
  state.todos = state.todos.slice(0, 100);
  writeAssistantState(state);
  return todo;
}

export function listTodos(limit = 15) {
  return readAssistantState().todos.slice(0, limit);
}

export function completeTodo(index) {
  const state = readAssistantState();
  const todo = state.todos[index - 1];
  if (!todo) return null;
  todo.done = true;
  todo.doneAt = new Date().toISOString();
  writeAssistantState(state);
  return todo;
}

export function readContacts(limit = 5) {
  if (!fs.existsSync(contactsPath)) return [];
  try {
    return JSON.parse(fs.readFileSync(contactsPath, "utf-8")).slice(-limit).reverse();
  } catch {
    return [];
  }
}
