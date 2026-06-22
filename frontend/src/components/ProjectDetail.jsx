import { useEffect, useState } from "react";
import { ArrowLeft, Download, ExternalLink, Github, Maximize2, MonitorPlay, Play } from "lucide-react";

function getDemoUrl(project) {
  return (
    project?.links?.webgl ||
    project?.links?.demo ||
    project?.links?.play ||
    project?.demoUrl ||
    project?.playUrl ||
    project?.buildUrl ||
    project?.webglUrl ||
    ""
  );
}

function getDirectDemoUrl(demoUrl) {
  if (!demoUrl) return "";
  const cleanUrl = demoUrl.replace(/\/$/, "");

  if (cleanUrl === "/play/circus" || cleanUrl === "/play/tavern" || cleanUrl === "/play/platformer") {
    return `${cleanUrl}/index.html`;
  }

  return demoUrl;
}

export default function ProjectDetail({ project, onBack, onOpenVideo }) {
  const [tab, setTab] = useState("overview");
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    setTab("overview");
    setShowIntro(true);
    const timer = setTimeout(() => setShowIntro(false), project.id === "shadow-of-the-nav" ? 4200 : 2600);
    return () => clearTimeout(timer);
  }, [project.id]);

  const isShadow = project.id === "shadow-of-the-nav";
  const demoUrl = getDemoUrl(project);
  const directDemoUrl = getDirectDemoUrl(demoUrl);

  return (
    <main className={`detailPage theme-${project.theme} project-${project.id} ${isShadow ? "shadowDetailPage" : ""}`}>
      {showIntro && (isShadow ? <ShadowAlphaIntro project={project} /> : <ProjectIntroTransition project={project} />)}

      <section className={`detailHero ${isShadow ? "shadowFinalHero simpleShadowHero" : ""}`}>
        <div className="detailHeroBg" style={{ backgroundImage: isShadow ? `url("/transitions/shadow/clearing-house-bg.jpg")` : project.cover ? `url(${project.cover})` : "" }} />
        <div className="detailHeroOverlay" />
        <button className="backButton" onClick={onBack}><ArrowLeft size={18} />Назад к портфолио</button>

        <div className="detailHeroContent">
          <div className="detailTitleRow">
            {project.icon && <img src={project.icon} alt="" />}
            <div><p className="eyebrow">{project.subtitle}</p><h1>{project.title}</h1></div>
          </div>
          <p>{project.longDescription || project.description}</p>
          <div className="detailActions">
            {project.media?.clips?.length > 0 && <button onClick={() => onOpenVideo?.(project)}><Play size={17} />Смотреть видео</button>}
            {demoUrl && <a className="detailDemoAction" href={demoUrl}><MonitorPlay size={17} />Играть демо</a>}
            {project.links?.itch && <a href={project.links.itch} target="_blank" rel="noreferrer"><ExternalLink size={17} />itch.io</a>}
            {project.links?.github && <a href={project.links.github} target="_blank" rel="noreferrer"><Github size={17} />GitHub</a>}
            {project.links?.windows && <a href={project.links.windows} target="_blank" rel="noreferrer"><Download size={17} />Windows</a>}
            {project.links?.android && <a href={project.links.android} target="_blank" rel="noreferrer"><Download size={17} />Android</a>}
          </div>
        </div>
      </section>

      <section className={`detailContent ${isShadow ? "shadowDetailContent simpleShadowContent" : ""}`}>
        <div className="detailTabs">
          <button className={tab === "overview" ? "active" : ""} onClick={() => setTab("overview")}>Обзор</button>
          <button className={tab === "gameplay" ? "active" : ""} onClick={() => setTab("gameplay")}>Геймплей</button>
          <button className={tab === "media" ? "active" : ""} onClick={() => setTab("media")}>Видео</button>
          <button className={tab === "tech" ? "active" : ""} onClick={() => setTab("tech")}>Технологии</button>
        </div>

        {tab === "overview" && <div className="detailGrid"><InfoPanel title="Цель проекта"><p>{project.details?.goal}</p></InfoPanel><InfoPanel title="Моя роль"><ul>{(project.myRole || []).map(item => <li key={item}>{item}</li>)}</ul></InfoPanel><InfoPanel title="Особенности"><div className="detailChips">{(project.features || []).map(item => <span key={item}>{item}</span>)}</div></InfoPanel></div>}

        {tab === "gameplay" && <div className="detailGrid"><InfoPanel title="Что делает игрок"><ul>{(project.details?.gameplay || []).map(item => <li key={item}>{item}</li>)}</ul></InfoPanel><InfoPanel title="Следующие шаги"><ul>{(project.details?.nextSteps || []).map(item => <li key={item}>{item}</li>)}</ul></InfoPanel></div>}

        {tab === "media" && <VideoGallery project={project} onOpenVideo={onOpenVideo} />}

        {tab === "tech" && <div className="detailGrid"><InfoPanel title="Стек"><div className="detailChips">{(project.stack || []).map(item => <span key={item}>{item}</span>)}</div></InfoPanel><InfoPanel title="Платформы"><div className="detailChips">{(project.platforms || []).map(item => <span key={item}>{item}</span>)}</div></InfoPanel><InfoPanel title="Движок"><p>{project.engine}</p></InfoPanel></div>}

        {demoUrl && (
          <section className="projectBuildBlock">
            <div className="projectBuildHeader">
              <span>Билд проекта</span>
              <h2>Демо и ссылки</h2>
              <p>Здесь остаётся описание проекта, а ниже — отдельная красивая зона для запуска playable-билда.</p>
            </div>

            <article className={`projectBuildCard project-build-${project.id}`}>
              <div className="projectBuildPreview" style={{ backgroundImage: project.cover ? `url(${project.cover})` : "" }}>
                <div className="projectBuildPreviewOverlay" />
                {project.icon && <img src={project.icon} alt="" />}
                <span>{project.status || "Playable demo"}</span>
              </div>

              <div className="projectBuildInfo">
                <div>
                  <p>{project.engine || "Unity / WebGL"}</p>
                  <h3>{project.title}</h3>
                  <span>{project.shortRole || project.description}</span>
                </div>

                <div className="projectBuildActions">
                  <a className="projectBuildPlay" href={demoUrl}>
                    <Play size={18} />
                    Играть демо
                  </a>

                  {directDemoUrl && (
                    <a className="projectBuildGhost" href={directDemoUrl} target="_blank" rel="noreferrer">
                      <Maximize2 size={18} />
                      На весь экран
                    </a>
                  )}

                  {project.media?.clips?.length > 0 && (
                    <button className="projectBuildGhost" onClick={() => onOpenVideo?.(project)}>
                      <Play size={18} />
                      Видео
                    </button>
                  )}
                </div>
              </div>
            </article>
          </section>
        )}
      </section>
    </main>
  );
}

function InfoPanel({ title, children }) {
  return <article className="infoPanel"><h3>{title}</h3>{children}</article>;
}

function VideoGallery({ project, onOpenVideo }) {
  const clips = project.media?.clips || [];

  if (!clips.length) {
    return (
      <div className="videoPlaceholder bigPlaceholder">
        <Play size={42} />
        <h3>Видео пока не добавлено</h3>
        <p>Позже сюда можно добавить геймплей или демонстрацию проекта.</p>
      </div>
    );
  }

  return (
    <div className="clipGallery">
      {clips.map(clip => (
        <button key={clip.src} className="clipCard" onClick={() => onOpenVideo?.(project)}>
          <video src={clip.src} poster={clip.poster} muted playsInline preload="metadata" />
          <span><Play size={16} />{clip.title}</span>
        </button>
      ))}
    </div>
  );
}

function ProjectIntroTransition({ project }) {
  const labels = {
    "forest-survival-prototype": "Загрузка леса...",
    "meme-tavern": "Открываем сундук...",
    "mobile-platformer": "Загрузка модуля...",
    "pc-platformer": "Загрузка модуля...",
    "digital-circus-clicker": "Запуск шоу...",
    "graphs-and-databases": "Подготовка данных...",
    "cv-heatmap": "Сканирование маршрутов..."
  };

  return (
    <div className={`genericProjectIntro cleanProjectIntro theme-${project.theme}`}>
      <div className="genericIntroBg" style={{ backgroundImage: project.cover ? `url(${project.cover})` : "" }} />
      <div className="genericIntroVignette" />
      <div className="genericIntroOrb" />
      {project.icon && <img className="genericIntroIcon" src={project.icon} alt="" />}
      <div className="genericIntroText"><span>{labels[project.id] || "Загрузка проекта..."}</span><b>{project.title}</b></div>
    </div>
  );
}

function ShadowAlphaIntro({ project }) {
  return (
    <div className="shadowAlphaIntro">
      <div className="shadowAlphaBg" style={{ backgroundImage: project.cover ? `url(${project.cover})` : `url("/transitions/shadow/forest-entry-bg.jpg")` }} />
      <div className="shadowAlphaVignette" />
      <img className="alphaTree alphaTreeLeft" src="/transitions/shadow/trees-foreground-left.png" alt="" />
      <img className="alphaTree alphaTreeRight" src="/transitions/shadow/trees-foreground-right.png" alt="" />
      <img className="alphaMonster alphaOpletay" src="/transitions/shadow/opletay-silhouette.png" alt="" />
      <img className="alphaMonster alphaNavka" src="/transitions/shadow/navka-silhouette.png" alt="" />
      <img className="alphaMonster alphaMolchalnik" src="/transitions/shadow/molchalnik-silhouette.png" alt="" />
      <img className="alphaKolovertysh" src="/transitions/shadow/kolovertysh-eyes.png" alt="" />
      <div className="shadowAlphaCenter">{project.icon && <img src={project.icon} alt="" />}<span>Входим в Навь...</span><b>{project.title}</b></div>
    </div>
  );
}
