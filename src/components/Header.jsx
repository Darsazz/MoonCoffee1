import { useState } from "react";

function Header() {

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  const [successMessage, setSuccessMessage] = useState("");

  const [isSending, setIsSending] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
  });
  // ===== ДАТЫ =====
  const today = new Date();

  const dates = Array.from({ length: 4 }, (_, i) => {

    const d = new Date();

    d.setDate(today.getDate() + i);

    return {
      value: d.toISOString().split("T")[0],
      label: d.toLocaleDateString("ru-RU"),
    };

  });

  // ===== ЗАКРЫТИЕ =====
  const closeModal = () => {

    setIsModalOpen(false);

    setErrorMessage("");

    setFormData({
      name: "",
      phone: "",
      date: "",
      time: "",
      guests: "",
    });

  };

  // ===== ОТПРАВКА =====
  // ===== ОТПРАВКА =====
const handleSubmit = async (e) => {

  e.preventDefault();

  setErrorMessage("");

  const trimmedName = formData.name.trim();

  // ===== ИМЯ =====
  if (trimmedName.length < 2) {
    setErrorMessage("Введите корректное имя");
    return;
  }

  if (!/^[A-Za-zА-Яа-яЁё\s]+$/.test(trimmedName)) {
    setErrorMessage("Имя может содержать только буквы");
    return;
  }

  // ===== ТЕЛЕФОН =====
  const phoneNumbers = formData.phone.replace(/\D/g, "");

  if (phoneNumbers.length < 11) {
    setErrorMessage("Введите корректный номер телефона");
    return;
  }

  // ===== ПРОВЕРКИ =====
  if (!formData.date) {
    setErrorMessage("Выберите дату");
    return;
  }

  if (!formData.time) {
    setErrorMessage("Выберите время");
    return;
  }

  if (!formData.guests) {
    setErrorMessage("Выберите гостей");
    return;
  }

  try {

    setIsSending(true);

    // ===== GET ПРОВЕРКА =====
    const response = await fetch(import.meta.env.VITE_URL);

    const bookings = await response.json();

    const alreadyBooked = bookings.some((b) => {

      const bookingDate =
        new Date(b.date).toISOString().split("T")[0];

      return (
        bookingDate === formData.date &&
        String(b.time).trim() === String(formData.time).trim()
      );

    });

    // ===== ЕСЛИ ЗАНЯТО =====
    if (alreadyBooked) {

      setIsSending(false);

      setErrorMessage(
        "Это время уже занято ❌"
      );

      return;
    }

    // ===== POST =====
    fetch(import.meta.env.VITE_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    // ===== SUCCESS =====
    setSuccessMessage(
      "Столик успешно забронирован ☕"
    );

    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);

    setIsSending(false);

    closeModal();

  } catch (err) {

    console.log(err);

    setIsSending(false);

    setErrorMessage("Ошибка отправки");

  }
};

  return (
    <>

      <header className="header">

        <div className="logo">
          <img src="../logo.png" alt="" />
          <span>MoonCoffee</span>
        </div>

        <nav>

  <button onClick={() =>
    document
      .getElementById("hero")
      ?.scrollIntoView({ behavior: "smooth" })
  }>
    Главная
  </button>

  <button onClick={() =>
    document
      .getElementById("about-info")
      ?.scrollIntoView({ behavior: "smooth" })
  }>
    О нас
  </button>

  <button onClick={() =>
    document
      .getElementById("menu-section")
      ?.scrollIntoView({ behavior: "smooth" })
  }>
    Меню
  </button>


  <button onClick={() =>
    document
      .getElementById("contacts")
      ?.scrollIntoView({ behavior: "smooth" })
  }>
    Контакты
  </button>

</nav>

        <button
          id="open-booking-modal"
          className="primary-btn"
          onClick={() => setIsModalOpen(true)}
        >
          Забронировать столик
        </button>

      </header>

      {/* SUCCESS */}
      {/* SUCCESS TOAST */}
{successMessage && (

  <div className="success-toast">

    <div className="success-icon">
      ✓
    </div>

    <div className="success-content">

      <span className="success-title">
        Бронирование подтверждено
      </span>

      <span className="success-text">
        {successMessage}
      </span>

    </div>

  </div>

)}

      {/* MODAL */}
      {isModalOpen && (

        <div
          className="overlay"
          onClick={closeModal}
        >

          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={closeModal}
            >
              ✕
            </button>

            <h2>Забронировать столик</h2>

            <form
              className="form"
              onSubmit={handleSubmit}
            >

              {/* NAME */}
              <input
                type="text"
                placeholder="Ваше имя"
                value={formData.name}
                onChange={(e) => {

                  const onlyLetters = e.target.value.replace(
                    /[^a-zA-Zа-яА-ЯёЁ\s]/g,
                    ""
                  );

                  setFormData({
                    ...formData,
                    name: onlyLetters,
                  });

                }}
              />

              {/* PHONE */}
              <input
                type="tel"
                placeholder="Телефон"
                value={formData.phone}
                onFocus={() => {

                  if (!formData.phone) {
                    setFormData({
                      ...formData,
                      phone: "+7",
                    });
                  }

                }}
                onChange={(e) => {

                  let numbers = e.target.value.replace(/\D/g, "");

                  numbers = numbers.slice(0, 11);

                  setFormData({
                    ...formData,
                    phone: "+" + numbers,
                  });

                }}
              />

              {/* DATE + TIME */}
              <div className="row">

                <select
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      date: e.target.value,
                    })
                  }
                >

                  <option value="" disabled>
                    Дата
                  </option>

                  {dates.map((d) => (
                    <option
                      key={d.value}
                      value={d.value}
                    >
                      {d.label}
                    </option>
                  ))}

                </select>

                <select
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      time: e.target.value,
                    })
                  }
                >

                  <option value="" disabled>
                    Время
                  </option>

                  {Array.from({ length: 10 }, (_, i) => {

                    const hour = 9 + i;

                    const formattedHour =
                      `${String(hour).padStart(2, "0")}:00`;

                    return (
                      <option
                        key={hour}
                        value={formattedHour}
                      >
                        {formattedHour}
                      </option>
                    );

                  })}

                </select>

              </div>

              {/* GUESTS */}
              <select
                value={formData.guests}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    guests: e.target.value,
                  })
                }
              >

                <option value="" disabled>
                  Количество гостей
                </option>

                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4+">4+</option>

              </select>

              {/* ERROR */}
              {errorMessage && (
                <div className="form-error">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSending}
              >
                {isSending
                  ? "Отправка..."
                  : "Забронировать"}
              </button>

            </form>

          </div>

        </div>

      )}

    </>
  );
}

export default Header;