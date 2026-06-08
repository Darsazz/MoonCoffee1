function Popular() {

  const drinks = [
    {
      name: "Latte",
      price: "190 ₽",
      image: "/latte.png",
    },
    {
      name: "Cappuccino",
      price: "190 ₽",
      image: "/cappuc.png",
    },
    {
      name: "Raf",
      price: "200 ₽",
      image: "/raf.png",
    },
    {
      name: "Matcha Latte",
      price: "220 ₽",
      image: "/matcha.png",
    },
  ];

  return (

    <section className="popular">

      <h2>Популярные напитки</h2>

      <div className="popular-items">

        {drinks.map((drink, index) => (

          <div
            className="popular-item"
            key={index}
          >

            <div className="popular-image">
            <img
              src={drink.image}
              alt={drink.name}
            />
            </div>

            <h3>{drink.name}</h3>

            <span>{drink.price}</span>

          </div>

        ))}

      </div>

    </section>

  );
}

export default Popular;