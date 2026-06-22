import { ArrowLeft, ExternalLink, Maximize2, MousePointer2, MonitorPlay, Sparkles, Gift, Coins } from "lucide-react";
import CursorGlow from "./CursorGlow";
import "../styles/circus-iframe-play-page.css";

export default function PlayCircus() {
  const directUrl = "/play/circus/index.html";

  return (
    <main className="circusIframePage">
      <CursorGlow />
      <div className="circusIframeBg" />
      <div className="circusIframeNoise" />

      <header className="circusIframeTopbar">
        <a className="circusIframeBack" href="/">
          <ArrowLeft size={18} />
          Назад в портфолио
        </a>

        <a className="circusIframeFullButton" href={directUrl} target="_blank" rel="noreferrer">
          <Maximize2 size={18} />
          Открыть на весь экран
        </a>
      </header>

      <section className="circusIframeHero">
        <div className="circusIframeLabel">
          <MonitorPlay size={18} />
          WebGL demo
        </div>

        <h1>Digital Circus Clicker</h1>
        <p>
          Браузерная версия кликера для портфолио. Демо запускается внутри сайта,
          как отдельная игровая витрина, без перехода на пустую Unity-страницу.
        </p>

        <div className="circusIframeControls">
          <span><MousePointer2 size={16} /> ЛКМ — клик / действие</span>
          <span><Coins size={16} /> Собирай монеты</span>
          <span><Gift size={16} /> Открывай награды</span>
        </div>
      </section>

      <section className="circusIframeFrameShell">
        <div className="circusIframeFrameHeader">
          <div>
            <b>Демо запускается внутри сайта</b>
            <span>Если Unity-билд зависнет, открой его на весь экран.</span>
          </div>

          <a href={directUrl} target="_blank" rel="noreferrer">
            <ExternalLink size={16} />
            Прямой запуск
          </a>
        </div>

        <div className="circusIframeFrameWrap">
          <iframe
            title="Digital Circus Clicker — WebGL демо"
            src={directUrl}
            allow="fullscreen; gamepad; autoplay"
            allowFullScreen
          />
        </div>
      </section>

      <section className="circusIframeNotes">
        <div>
          <b>Что смотреть</b>
          <p>Кликерный loop, награды, визуальный стиль, реакции интерфейса и общий темп демо.</p>
        </div>

        <div>
          <b>Важно</b>
          <p>Это портфолио-демо. Финальный баланс, звук и полировка UI дорабатываются отдельным билдом.</p>
        </div>

        <div>
          <b>Стиль</b>
          <p><Sparkles size={15} /> Яркая цирковая подача, карточки, монеты и быстрый feedback.</p>
        </div>
      </section>
    </main>
  );
}
