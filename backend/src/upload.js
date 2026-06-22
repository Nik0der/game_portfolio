const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  }
});

const upload = multer({ storage });

router.post("/upload-game", upload.single("file"), (req, res) => {
  const game = req.body.game;

  const zipPath = req.file.path;
  const target = path.join(__dirname, "../../frontend/public/play", game);

  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(target, { recursive: true });

  const { execSync } = require("child_process");

  execSync(`unzip -o ${zipPath} -d ${target}`);

  res.json({ ok: true, game });
});

module.exports = router;
