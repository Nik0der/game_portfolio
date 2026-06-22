import {
  getAllProjects,
  getProjectById,
  getProjectsByCategory,
  getStats
} from "../services/projectService.js";

export function listProjects(req, res) {
  const { category } = req.query;

  if (category) {
    return res.json(getProjectsByCategory(category));
  }

  return res.json(getAllProjects());
}

export function readProject(req, res) {
  const project = getProjectById(req.params.id);

  if (!project) {
    return res.status(404).json({ message: "Проект не найден" });
  }

  return res.json(project);
}

export function stats(req, res) {
  return res.json(getStats());
}
