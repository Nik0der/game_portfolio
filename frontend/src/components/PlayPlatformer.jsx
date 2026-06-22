import { ArrowLeft, ExternalLink, Maximize2, MousePointer2, MonitorPlay, Gamepad2 } from "lucide-react";
import CursorGlow from "./CursorGlow";
import "../styles/play-platformer.css";

export default function PlayPlatformer() {
  const directUrl = "/builds/platformer-webgl/index.html?v=prohvost-loader-20260622";

  return (
    <main className="playPage">
      <CursorGlow />
      <div className="playBg" />
      <div className="playNoise" />

      <header className="playTopbar">
        <a className="playBack" href="/">
          <ArrowLeft size={18} />
          Назад в портфолио
        </a>

        <a className="playFullButton" href={directUrl} target="_blank" rel="noreferrer">
          <Maximize2 size={18} />
          Открыть на весь экран
        </a>
      </header>

      <section className="playHeroBlock">
        <div className="playLabel">
          <MonitorPlay size={18} />
          WebGL demo
        </div>

        <h1>Sci-fi платформер</h1>
        <p>
          Короткая браузерная версия для портфолио. Это демонстрационный билд: цель — быстро показать управление,
          магазин улучшений, сбор деталей и общий визуальный стиль игры.
        </p>

        <div className="playControls">
          <span><Gamepad2 size={16} /> A/D или стрелки — движение</span>
          <span>Левый Shift — ближний удар</span>
          <span><MousePointer2 size={16} /> ЛКМ / кнопка — действие</span>
        </div>
      </section>

      <section className="playFrameShell">
        <div className="playFrameHeader">
          <div>
            <b>Демо запускается внутри сайта</b>
            <span>Если загрузка зависла, открой билд на весь экран.</span>
          </div>
          <a href={directUrl} target="_blank" rel="noreferrer">
            <ExternalLink size={16} />
            Прямой запуск
          </a>
        </div>

        <div className="playFrameWrap">
          <iframe
            title="Sci-fi платформер — WebGL демо"
            src={directUrl}
            allow="fullscreen; gamepad; autoplay"
            allowFullScreen
          />
        </div>
      </section>

      <section className="playNotes">
        <div>
          <b>Что смотреть</b>
          <p>Сбор деталей, магазин улучшений, базовое перемещение и короткий игровой цикл.</p>
        </div>
        <div>
          <b>Важно</b>
          <p>Это портфолио-демо, а не финальная версия игры. UI и звук внутри Unity нужно отполировать отдельным билдом.</p>
        </div>
      </section>
    </main>
  );
}
