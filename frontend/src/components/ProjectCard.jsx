import { motion } from "framer-motion";
import { Download, ExternalLink, Github, Play, ArrowRight } from "lucide-react";

function LinkButton({ href, children, icon }) {
  if (!href) return null;
  const isInternal = href.startsWith("/");
  return <a className="projectLink" href={href} target={isInternal ? undefined : "_blank"} rel={isInternal ? undefined : "noreferrer"}>{icon}{children}</a>;
}

export default function ProjectCard({ project, compact = false, onSelect, onOpenVideo }) {
  return (
    <motion.article
      className={`projectCard theme-${project.theme} ${compact ? "compactCard" : ""}`}
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      whileHover={{ y: -10, rotateX: 2, rotateY: -2 }}
    >
      <div className="projectMedia shine" style={{ backgroundImage: project.cover ? `url(${project.cover})` : "" }}>
        <div className="projectGradient" />
        <div className="mediaGrid" />

        {project.icon && (
          <div className="projectIconFloating">
            <img src={project.icon} alt="" />
          </div>
        )}

        <div className="engineBadge">{project.engine}</div>

        {project.media?.clips?.length > 0 && (
          <button className="hoverVideoButton" onClick={() => onOpenVideo?.(project)}>
            <Play size={18} />
            Видео
          </button>
        )}
      </div>

      <div className="projectBody">
        <div className="projectTop">
          <div className="projectTitleRow">
            {project.icon && <img className="projectSmallIcon" src={project.icon} alt="" />}
            <div>
              <p className="projectSubtitle">{project.subtitle}</p>
              <h3>{project.title}</h3>
            </div>
          </div>

          <span className={`statusBadge ${project.statusType || ""}`}>{project.status}</span>
        </div>

        <p className="projectDescription">{project.description}</p>

        {project.shortRole && (
          <div className="roleStrip">
            <b>Моя роль</b>
            <span>{project.shortRole}</span>
          </div>
        )}

        <div className="tags">
          {[...(project.platforms || []), ...(project.stack || []).slice(0, 5)].map(tag => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="projectLinks">
          <button className="projectLink detailsButton" onClick={() => onSelect?.(project)}>
            <ArrowRight size={16} />
            Подробнее
          </button>

          {project.media?.clips?.length > 0 && (
            <button className="projectLink detailsButton" onClick={() => onOpenVideo?.(project)}>
              <Play size={16} />
              Видео
            </button>
          )}

          <LinkButton href={project.links?.itch} icon={<ExternalLink size={16} />}>itch.io</LinkButton>
          <LinkButton href={project.links?.webgl} icon={<Play size={16} />}>Играть</LinkButton>
          <LinkButton href={project.links?.github} icon={<Github size={16} />}>GitHub</LinkButton>
          <LinkButton href={project.links?.windows} icon={<Download size={16} />}>Windows</LinkButton>
          <LinkButton href={project.links?.android} icon={<Download size={16} />}>Android</LinkButton>
        </div>
      </div>
    </motion.article>
  );
}