import { useState } from "react";
import { themes } from "./data/themes";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Logos from "./components/Logos";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import CtaSection from "./components/CtaSection";
import Footer from "./components/Footer";
import Modal from "./components/Modal";
import ThemeSwitcher from "./components/ThemeSwitcher";

export default function App() {
  const [themeKey, setThemeKey] = useState("blue");
  const [modal, setModal] = useState(null);

  const theme = themes[themeKey];

  const handleThemeChange = (key) => {
    setThemeKey(key);
    document.documentElement.setAttribute("data-theme", key === "blue" ? "" : key);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openModal = (type) => setModal(type);
  const closeModal = () => setModal(null);
  const switchModal = (type) => {
    setModal(null);
    setTimeout(() => setModal(type), 150);
  };

  return (
    <>
      <Navbar brand={theme.brand} logo={theme.logo} onOpenModal={openModal} />
      <Hero theme={theme} onOpenModal={openModal} />
      <Logos title={theme.logosTitle} logos={theme.logos} />
      <Features title={theme.featuresTitle} subtitle={theme.featuresSubtitle} features={theme.features} />
      <Pricing title={theme.pricingTitle} subtitle={theme.pricingSubtitle} plans={theme.pricing} onOpenModal={openModal} />
      <Testimonials title={theme.testimonialsTitle} subtitle={theme.testimonialsSubtitle} testimonials={theme.testimonials} />
      <CtaSection title={theme.ctaTitle} subtitle={theme.ctaSubtitle} buttonText={theme.ctaButton} />
      <Footer brand={theme.brand} logo={theme.logo} socialLinks={theme.socialLinks} />
      <ThemeSwitcher current={themeKey} onChange={handleThemeChange} />
      {modal && <Modal type={modal} onClose={closeModal} onSwitch={switchModal} />}
    </>
  );
}
