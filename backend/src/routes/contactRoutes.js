import { Router } from "express";
import { createContactRequest } from "../controllers/contactController.js";

const router = Router();

router.post("/", createContactRequest);

export default router;
