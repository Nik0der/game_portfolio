export default function Header() {
  return (
    <header className="header">
      <a className="logo" href="#top">
        <span className="logoMark">NK</span>
        <span>Game Portfolio</span>
      </a>

      <nav>
        <a href="#projects">Игры</a>
        <a href="#technical">Вуз</a>
        <a href="#skills">Навыки</a>
        <a href="#contact">Контакты</a>
      </nav>
    </header>
  );
}
