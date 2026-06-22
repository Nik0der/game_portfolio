import { Router } from "express";
import multer from "multer";
import path from "path";

const router = Router();

const storage = multer.diskStorage({
  destination: function (req, file, callback) {
    callback(null, "uploads/builds");
  },
  filename: function (req, file, callback) {
    const safeName = Date.now() + "-" + file.originalname.replaceAll(" ", "_");
    callback(null, safeName);
  }
});

const upload = multer({ storage });

router.post("/build", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Файл не загружен" });
  }

  return res.status(201).json({
    message: "Файл загружен",
    file: req.file
  });
});

export default router;
