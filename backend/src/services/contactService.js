import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const contactsPath = path.join(__dirname, "..", "data", "contact_requests.json");

function readContacts() {
  if (!fs.existsSync(contactsPath)) {
    return [];
  }

  return JSON.parse(fs.readFileSync(contactsPath, "utf-8"));
}

export function saveContactRequest(data) {
  const contacts = readContacts();

  const request = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    name: String(data.name || "").slice(0, 80),
    email: String(data.email || "").slice(0, 120),
    message: String(data.message || "").slice(0, 1500)
  };

  contacts.push(request);
  fs.writeFileSync(contactsPath, JSON.stringify(contacts, null, 2), "utf-8");

  return request;
}
