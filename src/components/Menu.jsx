import menu from "../data/menu";
import { useState } from "react";

function Menu() {
  const [activeCategory, setActiveCategory] = useState("coffee");

  const filteredMenu = menu.filter((item) => {
    if (activeCategory === "coffee") {
      return (
        item.category === "coffee" &&
        ["Эспрессо", "Американо", "Мокка", "Капучино"].includes(item.title)
      );
    }

    if (activeCategory === "dessert") {
      return item.category === "dessert"; // все 4 десерта
    }

    if (activeCategory === "cold") {
      return (
        item.category === "cold" &&
        item.title !== "Айс Мокка"
      );
    }

    return false;
  });

  return (
    <section id="menu-section" className="menu-section">
      <h2>Меню</h2>

      <div className="menu-tabs">
        <button
          className={activeCategory === "coffee" ? "tab active-tab" : "tab"}
          onClick={() => setActiveCategory("coffee")}
        >
          Кофе
        </button>

        <button
          className={activeCategory === "dessert" ? "tab active-tab" : "tab"}
          onClick={() => setActiveCategory("dessert")}
        >
          Десерты
        </button>

        <button
          className={activeCategory === "cold" ? "tab active-tab" : "tab"}
          onClick={() => setActiveCategory("cold")}
        >
          Холодные напитки
        </button>
      </div>

      <div className="menu-grid">
  {filteredMenu.map((item) => (
    <div className="menu-card card" key={item.id}>
      <img
        src={item.image || "/placeholder.jpg"}
        alt={item.title}
        loading="lazy"
        decoding="async"
        width="300"
        height="220"
      />

      <div className="menu-content">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <span>{item.price}</span>
      </div>
    </div>
  ))}
</div>
    </section>
  );
}

export default Menu;