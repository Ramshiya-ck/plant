import { motion } from "framer-motion";
import { plant1 } from "../assets/images";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Plant Type's", href: "#plants" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy", href: "#" },
];

const socialLinks = [
  { label: "FB", href: "#" },
  { label: "TW", href: "#" },
  { label: "LI", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#07130b] pt-16 pb-8 sm:pt-20">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {/* Brand */}
          <div className="flex flex-col">
            <a href="#home" className="flex items-center gap-2.5">
              <img
                src={plant1}
                alt="Planto"
                className="h-9 w-9 object-contain sm:h-10 sm:w-10"
              />
              <span className="text-xl font-bold text-white">Planto.</span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/50">
              Lorem ipsum dolor sit amet consectetur. Feugiat ut aliquet sit
              pellentesque sollicitudin. Egestas viverra nibh enim etiam aenean
              nisl lorem interdum.
            </p>
            <motion.div className="mt-8 flex gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium tracking-wide text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-base font-semibold text-white">Quick Link&apos;s</h4>
            <ul className="mt-5 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 transition-colors hover:text-white/80"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-base font-semibold text-white">For Every Update&apos;s</h4>
            <form
              className="mt-5 flex overflow-hidden rounded-lg border border-white/20"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter Email.."
                className="min-w-0 flex-1 bg-[#0a1a10] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-white px-5 py-3 text-xs font-bold tracking-wider text-[#07130b] transition-opacity hover:opacity-90"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>

        <p className="mt-14 text-right text-sm text-white/40">
          Planto © All right reserve
        </p>
      </div>
    </footer>
  );
}
