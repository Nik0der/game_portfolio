import { motion } from "framer-motion";
import { ArrowRight, Gamepad2, Layers3, Sparkles, Wrench } from "lucide-react";

export default function Hero({ stats }) {
  return (
    <section className="hero section cleanHero finalHero animatedHero" id="top">
      <motion.div
        className="heroContent finalHeroContent"
        initial={{ opacity: 0, y: 34, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.72, ease: "easeOut" }}
      >
        <div className="heroLabel">
          <Sparkles size={16} />
          <span>Unity / Game Developer</span>
        </div>

        <h1>Портфолио<span> разработчика игр</span></h1>

        <p className="heroText">
          Игровые прототипы, WebGL-билды, Unity-проекты и технические демо в одной аккуратной витрине.
        </p>

        <div className="heroActions">
          <button
            className="btn primary magnetic"
            type="button"
            onClick={() => {
              document.querySelector("#spotlight")?.scrollIntoView({
                behavior: "smooth",
                block: "start"
              });
            }}
          >
            Смотреть проекты <ArrowRight size={18} />
          </button>

          <a className="btn ghost magnetic" href="#builds">Билды</a>
          <a className="btn ghost magnetic" href="#contact">Связаться</a>
        </div>

        <div className="stats">
          <div>
            <Gamepad2 size={20} />
            <b>{stats?.gameProjects ?? "5"}</b>
            <span>игровых проектов</span>
          </div>

          <div>
            <Layers3 size={20} />
            <b>{stats?.technicalProjects ?? "2"}</b>
            <span>учебных проекта</span>
          </div>

          <div>
            <Wrench size={20} />
            <b>{stats?.technologies ?? "27"}+</b>
            <span>технологий</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="finalHeroVisual animatedHeroVisual"
        initial={{ opacity: 0, x: 46, scale: 0.94, rotateY: -8 }}
        animate={{ opacity: 1, x: 0, scale: 1, rotateY: -4 }}
        transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
        aria-hidden="true"
      >
        <motion.div
          className="finalHeroVisualImage"
          animate={{ y: [0, -10, 0], scale: [1, 1.025, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="heroFloatCard cardNav"
          animate={{ y: [0, -12, 0], rotate: [-1.2, .8, -1.2] }}
          transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span>01</span>
          <b>Shadows of the Nav</b>
          <small>Slavic Horror</small>
        </motion.div>

        <motion.div
          className="heroFloatCard cardPlatformer"
          animate={{ y: [0, 10, 0], rotate: [1, -1, 1] }}
          transition={{ duration: 8.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span>02</span>
          <b>Sci-fi платформер</b>
          <small>WebGL Demo</small>
        </motion.div>

        <motion.div
          className="heroFloatCard cardTech"
          animate={{ y: [0, -8, 0], rotate: [.8, -1.1, .8] }}
          transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <span>03</span>
          <b>CV Heatmap</b>
          <small>OpenCV + Unity</small>
        </motion.div>

        <div className="finalHeroGlow" />
      </motion.div>
    </section>
  );
}
