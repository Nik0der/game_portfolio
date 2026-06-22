const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5050/api";

async function loadLocalProjects() {
  const response = await fetch("/data/projects.json");

  if (!response.ok) {
    throw new Error("Не удалось загрузить локальный projects.json");
  }

  return response.json();
}

async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}

export async function getProjects(category = "") {
  try {
    const query = category ? `?category=${category}` : "";
    const data = await request(`/projects${query}`);

    if (Array.isArray(data)) {
      return data;
    }

    if (Array.isArray(data.projects)) {
      return data.projects;
    }

    return [];
  } catch (error) {
    console.warn("API не ответил, беру проекты из frontend/public/data/projects.json", error);

    const localProjects = await loadLocalProjects();

    if (category) {
      return localProjects.filter(project => project.category === category);
    }

    return localProjects;
  }
}

export async function getProjectStats() {
  try {
    return await request("/projects/stats");
  } catch (error) {
    console.warn("API stats не ответил, считаю статистику локально", error);

    const projects = await loadLocalProjects();

    return {
      total: projects.length,
      games: projects.filter(project => project.category === "game").length,
      technical: projects.filter(project => project.category === "technical").length,
      webgl: projects.filter(project => project.platforms?.includes("WebGL")).length
    };
  }
}

export async function sendContactRequest(data) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(`${API_URL}/contact`, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok || result.ok === false) {
      throw new Error(result.message || `Contact API error: ${response.status}`);
    }

    return result;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Сервер долго не отвечает. Напишите напрямую в Telegram: @Nikitakmenskii");
    }

    throw error;
  } finally {
    clearTimeout(timer);
  }
}
