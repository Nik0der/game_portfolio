import { ArrowLeft, ExternalLink, Maximize2, MonitorPlay, MousePointer2, PackageOpen, Sparkles, Coins } from "lucide-react";
import CursorGlow from "./CursorGlow";
import "../styles/tavern-iframe-play-page.css";

export default function PlayTavern() {
  const directUrl = "/play/tavern/index.html";

  return (
    <main className="tavernIframePage">
      <CursorGlow />
      <div className="tavernIframeBg" />
      <div className="tavernIframeNoise" />

      <header className="tavernIframeTopbar">
        <a className="tavernIframeBack" href="/">
          <ArrowLeft size={18} />
          Назад в портфолио
        </a>

        <a className="tavernIframeFullButton" href={directUrl} target="_blank" rel="noreferrer">
          <Maximize2 size={18} />
          Открыть на весь экран
        </a>
      </header>

      <section className="tavernIframeHero">
        <div className="tavernIframeLabel">
          <MonitorPlay size={18} />
          WebGL demo
        </div>

        <h1>Meme Tavern</h1>
        <p>
          Браузерная версия кликера про мемную таверну. Демо запускается внутри сайта:
          можно быстро показать игровой loop, карточки, прокачку и визуальный стиль проекта.
        </p>

        <div className="tavernIframeControls">
          <span><MousePointer2 size={16} /> ЛКМ — действие</span>
          <span><Coins size={16} /> Зарабатывай монеты</span>
          <span><PackageOpen size={16} /> Открывай карточки</span>
        </div>
      </section>

      <section className="tavernIframeFrameShell">
        <div className="tavernIframeFrameHeader">
          <div>
            <b>Демо запускается внутри сайта</b>
            <span>Если Unity-билд зависнет, открой его на весь экран.</span>
          </div>

          <a href={directUrl} target="_blank" rel="noreferrer">
            <ExternalLink size={16} />
            Прямой запуск
          </a>
        </div>

        <div className="tavernIframeFrameWrap">
          <iframe
            title="Meme Tavern — WebGL демо"
            src={directUrl}
            allow="fullscreen; gamepad; autoplay"
            allowFullScreen
          />
        </div>
      </section>

      <section className="tavernIframeNotes">
        <div>
          <b>Что смотреть</b>
          <p>Основной цикл кликов, получение монет, карточки, прокачку и реакцию интерфейса.</p>
        </div>

        <div>
          <b>Для портфолио</b>
          <p>Проект показывает работу с Unity UI, WebGL-билдом, progression loop и визуальной подачей.</p>
        </div>

        <div>
          <b>Стиль</b>
          <p><Sparkles size={15} /> Тёплая таверна, мемные предметы, карточки и награды.</p>
        </div>
      </section>
    </main>
  );
}
