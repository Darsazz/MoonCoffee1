function MobileMap() {

  return (

    <section className="mobile-map-section">

      <h2>
        Мы на карте
      </h2>

      <div className="mobile-map">

        <iframe
          className="mobile-map-frame"
          src="https://yandex.ru/map-widget/v1/?ll=83.797261%2C53.321940&z=18&pt=83.797242,53.321962,pm2rdm"
          width="100%"
          height="260"
          frameBorder="0"
          allowFullScreen
        ></iframe>

      </div>

    </section>

  );

}

export default MobileMap;