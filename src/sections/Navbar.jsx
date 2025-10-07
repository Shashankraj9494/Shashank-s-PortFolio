"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";

function Navigation({ onLinkClick }) {
  return (
    <ul className="nav-ul flex flex-col items-center sm:flex-row sm:space-x-2 space-y-4 sm:space-y-0">
      <li>
        <a href="#home" onClick={onLinkClick} className="nav-link text-neutral-400 hover:text-white transition-colors duration-300">
          Home
        </a>
      </li>
      <li>
        <a href="#about" onClick={onLinkClick} className="nav-link text-neutral-400 hover:text-white transition-colors duration-300">
          About
        </a>
      </li>
      <li>
        <a href="#work" onClick={onLinkClick} className="nav-link text-neutral-400 hover:text-white transition-colors duration-300">
          Projects
        </a>
      </li>
      <li>
        <a href="#certificates" onClick={onLinkClick} className="nav-link text-neutral-400 hover:text-white transition-colors duration-300">
          Certificates
        </a>
      </li>
      <li>
        <a href="#achievements" onClick={onLinkClick} className="nav-link text-neutral-400 hover:text-white transition-colors duration-300">
          Skills & Achievements
        </a>
      </li>
      <li>
        <a href="#contact" onClick={onLinkClick} className="nav-link text-neutral-400 hover:text-white transition-colors duration-300">
          Contact
        </a>
      </li>
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (e) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute("href").slice(1);
    const targetElement = document.getElementById(targetId);
    setIsOpen(false);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed inset-x-0 top-0 z-20 w-full backdrop-blur-lg bg-primary/40 border-b border-white/10">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-3 sm:py-4">
          {/* Logo / Name */}
          <a
            href="#home"
            className="text-lg sm:text-xl font-semibold text-neutral-400 hover:text-white transition-colors"
            onClick={handleLinkClick}
          >
            Chandracharrya Shashank Raju
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-center sm:hidden text-neutral-400 hover:text-white transition"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden sm:flex">
            <Navigation onLinkClick={handleLinkClick} />
          </nav>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          className="block overflow-hidden text-center sm:hidden"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <nav className="pb-5">
            <Navigation onLinkClick={handleLinkClick} />
          </nav>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;
