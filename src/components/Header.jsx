import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  CreditCard,
  Home,
  Info,
  Briefcase,
  BookOpen,
  Phone,
} from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleMenu = () => setIsOpen((s) => !s);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);

      if (y > lastScrollY && y > 120) setShowHeader(false);
      else setShowHeader(true);

      setLastScrollY(y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div
        className={`w-full transition-all duration-500 border-b backdrop-blur-lg ${
          scrolled
            ? "bg-white/95 border-gray-200 shadow-md"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-8 md:px-16 py-4">
          {/* Logo */}
          <a
            href="#home"
            className={`flex items-center gap-3 text-2xl font-bold tracking-tight transition ${
              scrolled ? "text-indigo-700" : "text-white"
            }`}
          >
            <div
              className={`p-2 rounded-lg ${
                scrolled ? "bg-indigo-100" : "bg-white/20"
              }`}
            >
              <CreditCard
                size={24}
                className={scrolled ? "text-indigo-600" : "text-yellow-300"}
              />
            </div>
            CreditFix Pro
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10 text-[1rem] font-medium">
            {[
              { href: "#home", label: "Home", icon: <Home size={18} /> },
              { href: "#about", label: "About", icon: <Info size={18} /> },
              {
                href: "#services",
                label: "Services",
                icon: <Briefcase size={18} />,
              },
              {
                href: "#education",
                label: "Education",
                icon: <BookOpen size={18} />,
              },
              
          { href: "#leadform", label: "Contact", icon: <Phone size={18} /> },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition ${
                  scrolled
                    ? "text-indigo-700 hover:text-indigo-900 hover:bg-indigo-50"
                    : "text-white hover:text-yellow-300 hover:bg-white/10"
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </a>
            ))}

            {/* Button */}
            <a
              href="#contact"
              className={`ml-4 px-5 py-2 rounded-full font-semibold transition duration-300 shadow-md ${
                scrolled
                  ? "bg-indigo-600 text-white hover:bg-indigo-700"
                  : "bg-yellow-300 text-indigo-800 hover:bg-yellow-400"
              }`}
            >
              Book Now
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className={`md:hidden p-2 rounded-md transition ${
              scrolled ? "text-indigo-700" : "text-white"
            }`}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div
          className={`md:hidden transition-all duration-500 overflow-hidden ${
            isOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"
          } bg-white shadow-md`}
        >
          <div className="flex flex-col items-center py-4 space-y-4 text-indigo-700">
           {[
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#leadform" },
].map((item) => (
  <a
    key={item.label}
    href={item.href}
    onClick={() => setIsOpen(false)}
    className="text-lg hover:text-indigo-900 transition"
  >
    {item.label}
  </a>
))}

            <a
              href="#contact"
              className="bg-indigo-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-indigo-700 transition"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;


