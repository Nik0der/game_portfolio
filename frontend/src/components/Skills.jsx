const skills = [
  "Unity", "C#", "Mobile UI", "Game Design", "Level Design",
  "WebGL", "Android Build", "OpenCV", "ASP.NET API",
  "React", "Express", "HTML/CSS/JS", "Git", "Game Economy"
];

export default function Skills() {
  const repeated = [...skills, ...skills];

  return (
    <section className="section" id="skills">
      <p className="eyebrow">Stack</p>
      <h2>Навыки и технологии</h2>

      <div className="skillMarquee">
        <div className="skillTrack">
          {repeated.map((skill, index) => (
            <span key={`${skill}-${index}`}>{skill}</span>
          ))}
        </div>
      </div>

      <div className="skills">
        {skills.map(skill => <span key={skill}>{skill}</span>)}
      </div>
    </section>
  );
}