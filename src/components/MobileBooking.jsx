import { useState } from "react";

function MobileBooking({ dates }) {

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

        return (
          String(b.date).trim() ===
          String(formData.date).trim()

          &&

          String(b.time).trim() ===
          String(formData.time).trim()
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

      // ===== УСПЕШНО =====
      setSuccessMessage(
        "Столик успешно забронирован ☕"
      );

      setTimeout(() => {
        setSuccessMessage("");
      }, 3500);

      // ===== ОЧИСТКА =====
      setFormData({
        name: "",
        phone: "",
        date: "",
        time: "",
        guests: "",
      });

      setIsSending(false);

      // ===== POST В ФОНЕ =====
      fetch(import.meta.env.VITE_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

    } catch (err) {

      console.log(err);

      setIsSending(false);

      setErrorMessage(
        "Ошибка отправки"
      );

    }
  };

  return (

    <div className="mobile-booking">

      {/* SUCCESS TOAST */}
      {successMessage && (

        <div className="mobile-toast">

          <div className="mobile-toast-icon">
            ✓
          </div>

          <div className="mobile-toast-text">
            {successMessage}
          </div>

        </div>

      )}

      <h2>
        Забронировать столик
      </h2>
      <p>
        Оставьте заявку, и мы
        забронируем для вас
        лучший столик
      </p>
      <form
        onSubmit={handleSubmit}
        className="form"
      >

        {/* NAME */}
        <input
          type="text"
          placeholder="Ваше имя"
          value={formData.name}
          onChange={(e) => {

            const onlyLetters =
              e.target.value.replace(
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

            let numbers =
              e.target.value.replace(/\D/g, "");

            numbers = numbers.slice(0, 11);

            setFormData({
              ...formData,
              phone: "+" + numbers,
            });

          }}
        />

        {/* DATE */}
        <select
          value={formData.date}
          onChange={(e) =>
            setFormData({
              ...formData,
              date: e.target.value,
            })
          }
        >

          <option value="">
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

        {/* TIME */}
        <select
          value={formData.time}
          onChange={(e) =>
            setFormData({
              ...formData,
              time: e.target.value,
            })
          }
        >

          <option value="">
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

          <option value="">
            Количество гостей
          </option>

          <option value="1">
            1 гость
          </option>

          <option value="2">
            2 гостя
          </option>

          <option value="3">
            3 гостя
          </option>

          <option value="4+">
            4+ гостей
          </option>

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
            ? "Отправляем..."
            : "Забронировать"}

        </button>

      </form>

    </div>

  );
}

export default MobileBooking;