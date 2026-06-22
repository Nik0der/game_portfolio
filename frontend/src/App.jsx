import { useEffect, useMemo, useState } from "react";
import { getProjects, getProjectStats } from "./api/client";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProjectCarousel from "./components/ProjectCarousel";
import ProjectDetail from "./components/ProjectDetail";
import Skills from "./components/Skills";
import Builds from "./components/Builds";
import VideoModal from "./components/VideoModal";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";
import "./styles/detail.css";
import "./styles/portfolio-clean.css";
import "./styles/project-transitions.css";
import "./styles/shadow-alpha-animation.css";
import "./styles/professional-upgrade.css";
import "./styles/russian-video-upgrade.css";
import "./styles/no-autoplay-video.css";
import "./styles/forest-visuals.css";
import "./styles/web-builds-prep.css";
import "./styles/new-backgrounds.css";
import "./styles/emergency-scroll-fix.css";
import "./styles/webgl-build-polish.css";
import PlayPlatformer from "./components/PlayPlatformer";
import "./styles/play-platformer.css";
import "./styles/final-visual-polish.css";
import "./styles/project-backgrounds-polish.css";
import "./styles/spotlight-backgrounds-final.css";
import "./styles/single-premium-carousel.css";
import "./styles/final-premium-structure.css";
import "./styles/forest-survival-separate-visual.css";
import "./styles/premium-animations.css";
import PlayCircus from "./components/PlayCircus";
import "./styles/circus-play-page.css";
import "./styles/real-contact-form.css";
import "./styles/contact-formsubmit-fix.css";
import "./styles/contact-no-hang-fix.css";
import "./styles/telegram-assistant-contact.css";
import "./styles/final-showcase-thematic-animations.css";
import "./styles/fix-final-showcase-background.css";
import "./styles/circus-webgl-build.css";
import "./styles/circus-iframe-play-page.css";
import PlayTavern from "./components/PlayTavern";
import "./styles/tavern-iframe-play-page.css";
import "./styles/detail-build-showcase.css";
import "./styles/meme-tavern-detail-items-animation.css";
import "./styles/platformer-tavern-circus-visuals.css";
import "./styles/tavern-only-items-layout-fix.css";

export default function App() {

  if (window.location.pathname === "/play/tavern") {
    return <PlayTavern />;
  }


  if (window.location.pathname === "/play/circus") {
    return <PlayCircus />;
  }

  if (window.location.pathname === "/play/platformer") {
    return <PlayPlatformer />;
  }

  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [videoProject, setVideoProject] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [projectsData, statsData] = await Promise.all([getProjects(), getProjectStats()]);
        setProjects(projectsData);
        setStats(statsData);
      } catch {
        setError("Backend не отвечает. Проверь, что API запущен.");
      }
    }
    loadData();
  }, []);

  function openProject(project) {
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const gameProjects = useMemo(() => projects.filter(p => p.category === "game"), [projects]);
  const technicalProjects = useMemo(() => projects.filter(p => p.category === "technical"), [projects]);

  return (
    <>
      <CursorGlow />
      <div className="mainOneBackground" />
      <div className="mainBackgroundOverlay" />
      <div className="grain" />
      <div className="scanlines" />
      {videoProject && <VideoModal project={videoProject} onClose={() => setVideoProject(null)} />}

      {selectedProject ? (
        <ProjectDetail project={selectedProject} onBack={() => setSelectedProject(null)} onOpenVideo={setVideoProject} />
      ) : (
        <>
          <Header />
          {error && <div className="errorBanner">{error}</div>}

          <main className="portfolioMain">
            <Hero stats={stats} projects={gameProjects} onSelect={openProject} />
            <ProjectCarousel projects={gameProjects} onSelect={openProject} onOpenVideo={setVideoProject} />

            <Builds projects={projects} />
            <Skills />
            <Contact />
          </main>

          <Footer />
        </>
      )}
    </>
  );
}
