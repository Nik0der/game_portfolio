import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

import projectRoutes from "./routes/projectRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import { notFound } from "./middleware/notFound.js";
import { startTelegramAssistantBot } from "./services/telegramAssistantBot.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5050;

const uploadRoutes = require("./upload");
app.use("/api", uploadRoutes);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(helmet({
  crossOriginResourcePolicy: false
}));

app.use(cors());

app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

app.get("/", (req, res) => {
  res.json({
    message: "Game Portfolio API is running",
    endpoints: [
      "GET /api/projects",
      "GET /api/projects?category=game",
      "GET /api/projects/stats",
      "GET /api/projects/:id",
      "POST /api/contact",
      "POST /api/upload/build"
    ]
  });
});

app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/upload", uploadRoutes);

app.use(notFound);

app.listen(PORT, () => {
  console.log(`API server started: http://localhost:${PORT}`);
  console.log(`LAN access: use your Mac IP, for example http://192.168.31.50:${PORT}`);
  startTelegramAssistantBot();
});
