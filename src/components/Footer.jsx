import contact from "../../contact";

function Footer( ) {
  return (
    <footer id="contacts" className="footer">
      <div className="footer-card card">
        
        <div className="footer-contacts">
  <h3>Контакты</h3>

  <p className="footer-item">
    <img src="/adress-footer.png" alt="" />
     <span>{contact.adress}</span>
  </p>

  <p className="footer-item">
    <img src="/telep-footer.png" alt="" />
      <span>{contact.phone}</span>
  </p>

  <p className="footer-item">
    <img src="/clocks-footer.png" alt="" />
    <span>{contact.workHours}</span>
  </p>

  {/* СОЦСЕТИ */}
  <div className="footer-socials">
    <a
      href="https://www.instagram.com/mooncoffeespace/"
      target="_blank"
      rel="noopener noreferrer"
      className="social-btn"
    >
      <img src="/insta.png" alt="Instagram" />
    </a>

    <a
      href="https://web.telegram.org/a/#7011424257"
      target="_blank"
      rel="noopener noreferrer"
      className="social-btn"
    >
      <img src="/tg-footer.png" alt="Telegram" />
    </a>

    <a
      href="https://vk.com/mooncoffee.crimea"
      target="_blank"
      rel="noopener noreferrer"
      className="social-btn vk-btn"
    >
      <img src="/vk-footer.png" alt="VK" />
    </a>
  </div>
</div>

        <div>

          <div className="map">
            <iframe
              className="map-frame"
              src="https://yandex.ru/map-widget/v1/?ll=83.797261%2C53.321940&z=18&pt=83.797242,53.321962,pm2rdm"
              width="100%"
              height="200"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        <div className="footer-booking desktop-only">
        <h3>Забронировать столик</h3>

        <p>
          Оставьте заявку и мы забронируем
          для вас лучший столик
        </p>

        <button
        className="secondary-btn"
        onClick={() =>
          document
            .getElementById("open-booking-modal")
            ?.click()
        }
      >
        Забронировать
      </button>
      </div>


      </div>
    </footer>
  );
}

export default Footer;