import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineSearch,
  HiOutlineShoppingBag,
  HiOutlineMenuAlt3,
  HiOutlineX,
  HiChevronDown,
} from "react-icons/hi";
import { plant1 } from "../assets/images";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Plant Type's", href: "#plants", hasChevron: true },
  { label: "More", href: "#more" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-transparent"
    >
      <nav className="container mx-auto grid grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-5 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        {/* Logo — plant1.png */}
        <a href="#home" className="group flex items-center gap-2.5 justify-self-start">
          <img
            src={plant1}
            alt="Planto"
            className="h-8 w-8 object-contain sm:h-9 sm:w-9"
          />
          <span className="text-lg font-bold tracking-tight text-white sm:text-xl">
            Planto.
          </span>
        </a>

        {/* Center nav — desktop */}
        <ul className="hidden items-center justify-center gap-8 lg:flex xl:gap-10">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="flex items-center gap-0.5 text-sm text-white/90 transition-colors hover:text-white"
              >
                {link.label}
                {link.hasChevron && (
                  <HiChevronDown className="text-xs opacity-75" />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Right icons */}
        <div className="flex items-center justify-end gap-4 text-xl text-white">
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="hidden sm:block"
            aria-label="Search"
          >
            <HiOutlineSearch />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Cart"
          >
            <HiOutlineShoppingBag />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setMenuOpen((o) => !o)}
            className="text-2xl lg:hidden"
            aria-label="Menu"
          >
            {menuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
          </motion.button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#07130b]/90 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-3 text-white/90 hover:bg-white/10"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
