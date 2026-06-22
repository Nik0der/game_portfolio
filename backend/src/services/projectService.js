import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectsPath = path.join(__dirname, "..", "data", "projects.json");

export function getAllProjects() {
  const raw = fs.readFileSync(projectsPath, "utf-8");
  return JSON.parse(raw).sort((a, b) => a.priority - b.priority);
}

export function getProjectById(id) {
  return getAllProjects().find(project => project.id === id);
}

export function getProjectsByCategory(category) {
  return getAllProjects().filter(project => project.category === category);
}

export function getStats() {
  const projects = getAllProjects();
  const uniqueTech = new Set(projects.flatMap(project => project.stack || []));

  return {
    totalProjects: projects.length,
    gameProjects: projects.filter(project => project.category === "game").length,
    technicalProjects: projects.filter(project => project.category === "technical").length,
    technologies: uniqueTech.size,
    owner: process.env.SITE_OWNER || "Nikita Kamensky"
  };
}
