import Header from "./Header";

function Hero() {
  return (
    <section id="hero" className="hero">

      <Header />

      <div className="hero-content">
        <span>Добро пожаловать в MoonCoffee</span>

        <h1>
          Твой уютный
          <br />
          кофейный уголок
        </h1>

        <p>
          Ароматный кофе, свежая выпечка

          <br className="mobile-br" />

          и тёплая атмосфера каждый день.
        </p>

        <div className="hero-buttons">
          <a href="/menu.pdf" target="_blank" rel="noopener noreferrer" className="primary-btn">
            Посмотреть меню
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;