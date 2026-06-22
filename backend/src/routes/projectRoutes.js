import { Router } from "express";
import { listProjects, readProject, stats } from "../controllers/projectController.js";

const router = Router();

router.get("/", listProjects);
router.get("/stats", stats);
router.get("/:id", readProject);

export default router;
