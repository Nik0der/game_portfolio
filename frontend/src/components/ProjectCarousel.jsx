import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Play, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

function getBackground(project) {
  return (
    project?.visuals?.cardBackground ||
    project?.visuals?.heroBackground ||
    project?.background ||
    project?.cover ||
    ""
  );
}

function getPreview(project) {
  return (
    project?.visuals?.previewImage ||
    project?.cover ||
    project?.visuals?.cardBackground ||
    project?.background ||
    ""
  );
}

export default function ProjectCarousel({ projects = [], onSelect, onOpenVideo }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const cardRef = useRef(null);

  const cleanProjects = useMemo(
    () => projects.filter(project => project?.category === "game"),
    [projects]
  );

  useEffect(() => {
    if (!cleanProjects.length || paused) return;

    const timer = setInterval(() => {
      setIndex(current => (current + 1) % cleanProjects.length);
    }, 7400);

    return () => clearInterval(timer);
  }, [cleanProjects.length, paused]);

  if (!cleanProjects.length) return null;

  const project = cleanProjects[index];
  const background = getBackground(project);
  const preview = getPreview(project);

  function previous() {
    setIndex(current => (current - 1 + cleanProjects.length) % cleanProjects.length);
  }

  function next() {
    setIndex(current => (current + 1) % cleanProjects.length);
  }

  function handleMouseMove(event) {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    card.style.setProperty("--mx", `${x}`);
    card.style.setProperty("--my", `${y}`);
  }

  return (
    <section className="section finalShowcaseSection" id="spotlight">
      <div className="finalShowcaseTop">
        <div>
          <p className="eyebrow">Главная витрина</p>
          <h2>Игровые проекты</h2>
        </div>

        <div className="carouselControls finalShowcaseControls">
          <button onClick={previous} aria-label="Предыдущий проект"><ArrowLeft size={18} /></button>
          <button onClick={next} aria-label="Следующий проект"><ArrowRight size={18} /></button>
        </div>
      </div>

      <div
        ref={cardRef}
        className={`finalShowcaseCard theme-${project.theme || ""} project-${project.id}`}
        data-project-id={project.id}
        style={{ "--project-bg": background ? `url(${background})` : "none" }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            className="finalShowcaseInner"
            initial={{ opacity: 0, y: 30, scale: 0.985, filter: "blur(14px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -26, scale: 0.985, filter: "blur(14px)" }}
            transition={{ duration: 0.68, ease: "easeOut" }}
          >
            <div className="finalShowcaseText">
              <div className="finalBadgeRow">
                {project.icon && <img className="finalProjectIcon" src={project.icon} alt="" />}
                <span className={`statusBadge ${project.statusType || ""}`}>{project.status}</span>
              </div>

              <h3>{project.title}</h3>
              <p className="finalDescription">{project.description}</p>

              {project.shortRole && (
                <div className="finalRole">
                  <b>Моя роль</b>
                  <span>{project.shortRole}</span>
                </div>
              )}

              <div className="finalTags">
                {[...(project.platforms || []), ...(project.stack || []).slice(0, 5)].map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="finalActions">
                <button className="btn primary finalMainButton" onClick={() => onSelect?.(project)}>
                  <ArrowRight size={18} />
                  Открыть проект
                </button>

                {project.links?.webgl && (
                  <a className="btn ghost finalPlayButton" href={project.links.webgl}>
                    <Play size={18} />
                    Играть демо
                  </a>
                )}

                {project.media?.clips?.length > 0 && (
                  <button className="btn ghost" onClick={() => onOpenVideo?.(project)}>
                    <Play size={18} />
                    Видео
                  </button>
                )}

                {project.links?.itch && (
                  <a className="btn ghost" href={project.links.itch} target="_blank" rel="noreferrer">
                    <ExternalLink size={18} />
                    itch.io
                  </a>
                )}
              </div>
            </div>

            <motion.div
              className="finalFloatingArt"
              initial={{ opacity: 0, x: 58, scale: 0.94, rotateY: -10 }}
              animate={{ opacity: 1, x: 0, scale: 1, rotateY: -6 }}
              exit={{ opacity: 0, x: 58, scale: 0.94, rotateY: 8 }}
              transition={{ duration: 0.78, delay: 0.08, type: "spring", stiffness: 90, damping: 18 }}
            >
              <motion.div
                className="finalFloatingImage"
                style={{ backgroundImage: preview ? `url(${preview})` : "" }}
                animate={{
                  y: [0, -13, 0],
                  rotateZ: [-0.55, 0.55, -0.55],
                  scale: [1, 1.018, 1]
                }}
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.div
                className="finalFloatingShadow"
                animate={{ scale: [1, 1.12, 1], opacity: [.32, .46, .32] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="finalFloatingBadges">
                <span><Sparkles size={15} /> {project.features?.[0] || "Gameplay"}</span>
                <span>{project.engine || "Unity"}</span>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div className="finalProjectNav">
          {cleanProjects.map((item, itemIndex) => (
            <button
              key={item.id}
              className={itemIndex === index ? "active" : ""}
              onClick={() => setIndex(itemIndex)}
            >
              <span>{String(itemIndex + 1).padStart(2, "0")}</span>
              {item.icon && <img src={item.icon} alt="" />}
              <b>{item.title}</b>
              {itemIndex === index && <i className="projectTabProgress" aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
