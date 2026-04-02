import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar({ brand, logo, onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Features", "Pricing", "Testimonials", "Contact"];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 transition-shadow ${scrolled ? "shadow-md" : ""}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-[72px]">
        <a href="#" className="flex items-center gap-2.5 font-extrabold text-xl text-gray-900">
          <div className="w-9 h-9 bg-primary text-white rounded-[10px] flex items-center justify-center font-extrabold text-lg">{logo}</div>
          {brand}
        </a>
        <ul className="hidden md:flex gap-8">
          {links.map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} className="text-[15px] font-medium text-gray-500 hover:text-gray-900 transition-colors">{item}</a>
            </li>
          ))}
        </ul>
        <div className="hidden md:flex items-center gap-2">
          <button onClick={() => onOpenModal("login")} className="px-5 py-3 text-[15px] font-medium text-gray-900 hover:text-primary transition-colors">Log in</button>
          <button onClick={() => onOpenModal("signup")} className="px-6 py-3 bg-primary text-white rounded-lg text-[15px] font-semibold hover:bg-primary-dark transition-all hover:-translate-y-0.5 hover:shadow-lg">Get Started</button>
        </div>
        <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-lg px-6 py-4 flex flex-col gap-4">
          {links.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="text-[15px] font-medium text-gray-500 hover:text-gray-900">{item}</a>
          ))}
          <hr className="border-gray-200" />
          <button onClick={() => { onOpenModal("login"); setMenuOpen(false); }} className="text-left text-[15px] font-medium">Log in</button>
          <button onClick={() => { onOpenModal("signup"); setMenuOpen(false); }} className="px-6 py-3 bg-primary text-white rounded-lg text-[15px] font-semibold text-center">Get Started</button>
        </div>
      )}
    </nav>
  );
}
