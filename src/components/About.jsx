function About() {
  return (
    <section className="about">

      <div id="about-info" className="about-info">

        <h2>О нас</h2>

        <p>
          MoonCoffee — это место, где начинается ваш <br />
          идеальный день. Мы готовим кофе <br />
          из отборных зёрен и создаём атмосферу <br />
          уюта и вдохновения.
        </p>

        <div className="features">

          <div className="feature">

            <div className="icon-box">
              <img
                src="/cofee.png"
                className="coffee-icon"
                alt=""
              />
            </div>

            <p>
              Авторский <br />
              кофе
            </p>

          </div>

          <div className="feature">

            <div className="icon-box">
              <img
                src="/cookie.png"
                className="cookie-icon"
                alt=""
              />
            </div>

            <p>
              Свежая <br />
              выпечка
            </p>

          </div>

          <div className="feature">

            <div className="icon-box">
              <img
                src="/pufik.png"
                className="pufik-icon"
                alt=""
              />
            </div>

            <p>
              Уютная <br />
              атмосфера
            </p>

          </div>

        </div>

      </div>

      <div className="about-image card">
        <img
          src="../MoonCoffee.png"
          alt=""
        />
      </div>

    </section>
  );
}

export default About;