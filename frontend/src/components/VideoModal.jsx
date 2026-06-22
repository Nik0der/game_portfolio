import { useState } from "react";
import { X, Play } from "lucide-react";

export default function VideoModal({ project, onClose }) {
  const clips = project?.media?.clips || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeClip = clips[activeIndex];

  return (
    <div className="modalOverlay" onClick={onClose}>
      <div className={`videoModal theme-${project?.theme || ""}`} onClick={event => event.stopPropagation()}>
        <button className="modalClose" onClick={onClose}><X size={20} /></button>

        <div className="modalHeader">
          {project?.icon && <img src={project.icon} alt="" />}
          <div>
            <p className="eyebrow">Видео проекта</p>
            <h3>{project?.title}</h3>
          </div>
        </div>

        {activeClip ? (
          <>
            <div className="localVideoFrame">
              <video key={activeClip.src} src={activeClip.src} poster={activeClip.poster} controls autoPlay muted playsInline />
            </div>

            {clips.length > 1 && (
              <div className="clipList">
                {clips.map((clip, index) => (
                  <button key={clip.src} className={index === activeIndex ? "active" : ""} onClick={() => setActiveIndex(index)}>
                    {clip.poster && <img src={clip.poster} alt="" />}
                    <span>{clip.title}</span>
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="videoPlaceholder bigPlaceholder">
            <Play size={48} />
            <h3>Видео пока не добавлено</h3>
            <p>Для этого проекта можно позже добавить ролик в <code>media.clips</code> внутри <code>projects.json</code>.</p>
          </div>
        )}
      </div>
    </div>
  );
}