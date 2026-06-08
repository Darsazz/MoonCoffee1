import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Popular from "./components/Popular";
import Footer from "./components/Footer";
import MobileBooking from "./components/MobileBooking";
import MobileMap from "./components/MobileMap";
import "./styles/global.css";
import { useEffect } from "react";


function App() {
   useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const today = new Date();

  const dates = Array.from({ length: 4 }, (_, i) => {
    const d = new Date();
    d.setDate(today.getDate() + i);

    return {
      value: d.toISOString().split("T")[0],
      label: d.toLocaleDateString("ru-RU"),
    };
  });

  console.log("URL", import.meta.env.VITE_URL)

  return (
    <div className="app">
      <Hero />
      <About />
      <Menu />
      <div className="desktop-only">
        <Popular />
      </div>
      <MobileMap />
      <MobileBooking URL={import.meta.env.VITE_URL} dates={dates} />

      <Footer />
    </div>
  );
}

export default App;