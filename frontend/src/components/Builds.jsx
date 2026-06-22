import { ExternalLink, Play, Download, Github, FileText } from "lucide-react";

function hasAnyLink(project) {
  const links = project.links || {};
  return Boolean(links.webgl || links.demo || links.windows || links.android || links.itch || links.github || links.report || links.build);
}

function Action({ href, label, icon, primary = false }) {
  if (!href) return null;
  const isInternal = href.startsWith("/");
  return <a className={`buildAction ${primary ? "primary" : ""}`} href={href} target={isInternal ? undefined : "_blank"} rel={isInternal ? undefined : "noreferrer"}>{icon}{label}</a>;
}

export default function Builds({ projects = [] }) {
  const buildProjects = projects.filter(hasAnyLink);

  return (
    <section className="section buildsSection buildsSectionPolished" id="builds">
      <div className="sectionHead cleanHead"><div><p className="eyebrow">Билды</p><h2>Демо и ссылки</h2></div></div>
      {buildProjects.length === 0 ? (
        <div className="buildEmptyPolished"><b>Пока нет публичных билдов</b><span>Когда появятся WebGL, Windows или GitHub-ссылки, они автоматически отобразятся здесь.</span></div>
      ) : (
        <div className="buildCardsGrid">
          {buildProjects.map(project => (
            <article className="buildCardPolished" key={project.id}>
              <div className="buildCardCover" style={{ backgroundImage: project.cover ? `url(${project.cover})` : "" }}>
                <div className="buildCardShade" />
                {project.icon && <img className="buildCardIcon" src={project.icon} alt="" />}
                <span className={`statusBadge ${project.statusType || ""}`}>{project.status}</span>
              </div>
              <div className="buildCardBody">
                <p>{project.engine}</p>
                <h3>{project.title}</h3>
                <div className="buildActions">
                  <Action href={project.links?.webgl || project.links?.demo} label="Играть демо" icon={<Play size={16} />} primary />
                  <Action href={project.links?.windows || project.links?.build} label="Windows" icon={<Download size={16} />} />
                  <Action href={project.links?.android} label="Android" icon={<Download size={16} />} />
                  <Action href={project.links?.itch} label="itch.io" icon={<ExternalLink size={16} />} />
                  <Action href={project.links?.github} label="GitHub" icon={<Github size={16} />} />
                  <Action href={project.links?.report} label="Отчёт" icon={<FileText size={16} />} />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
