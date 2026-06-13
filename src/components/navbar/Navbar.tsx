import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Services", href: "#services" },
  { name: "About Us", href: "#about" },
  { name: "Notice", href: "#notice" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "unset";
  }, [mobileMenuOpen]);

  return (
    <>
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-6 md:px-12 bg-nav text-main ${isScrolled ? "py-3 shadow-sm" : "py-5"
          }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-full hover:bg-black/5 transition"
              onClick={() => setMobileMenuOpen(true)}
            >
              <FiMenu size={24} />
            </button>

            <img src={logo} alt="Logo" className="h-12 md:h-14 object-contain" />
          </div>

          {/* CENTER NAV */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-sm font-medium text-main group"
              >
                {/* TEXT (NEVER CHANGES COLOR) */}
                <span className="text-main">
                  {link.name}
                </span>

                {/* UNDERLINE ANIMATION ONLY */}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-brand transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* RIGHT BUTTONS */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/login" target="_blank" rel="noopener noreferrer" className="btn-outline">
              Login
            </Link>

            <Link to="/register" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Register
            </Link>
          </div>

        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0 }}
              className="fixed top-0 left-0 bottom-0 w-72 sm:w-80 z-50 bg-nav shadow-2xl flex flex-col"
            >
              {/* HEADER */}
              <div className="p-6 flex justify-between items-center border-b border-black/10">
                <img src={logo} alt="Logo" className="h-10 object-contain" />

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-black/5 transition"
                >
                  <FiX size={22} />
                </button>
              </div>

              {/* NAV ITEMS */}
              <div className="flex flex-col gap-2 p-6">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    whileHover={{ x: 6 }}
                    className="text-lg font-medium p-3 rounded-xl text-main hover-bg-brand transition"
                  >
                    {link.name}
                  </motion.a>
                ))}

                {/* MOBILE BUTTONS */}
                <div className="mt-6 flex flex-col gap-3">
                  <Link to="/login" target="_blank" rel="noopener noreferrer" className="btn-outline w-full text-center">
                    Login
                  </Link>

                  <Link to="/register" target="_blank" rel="noopener noreferrer" className="btn-primary w-full text-center">
                    Register
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}