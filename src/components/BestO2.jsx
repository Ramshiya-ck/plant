import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import SectionTitle from "./SectionTitle";
import { plant7 } from "../assets/images";

const TOTAL_SLIDES = 4;

export default function BestO2() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i === 0 ? TOTAL_SLIDES - 1 : i - 1));
  const next = () => setActive((i) => (i === TOTAL_SLIDES - 1 ? 0 : i + 1));

  return (
    <section id="best-o2" className="relative bg-[#07130b] py-16 sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-600/10 blur-[120px]" />

      <div className="container relative z-10 mx-auto px-6 lg:px-8">
        <SectionTitle variant="corner">Our Best o2</SectionTitle>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-visible rounded-[32px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl sm:rounded-[40px] lg:rounded-[48px]"
        >
          <motion.div className="flex flex-col lg:flex-row lg:items-stretch">
            {/* Plant — left, overlaps card edge */}
            <div className="relative flex shrink-0 items-end justify-center px-6 pt-10 lg:w-[45%] lg:px-10 lg:pt-12">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active}
                  src={plant7}
                  alt="Monstera O2 plant collection"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.4 }}
                  className="relative z-10 h-56 w-full max-w-[320px] object-contain object-bottom drop-shadow-2xl sm:h-64 lg:absolute lg:-left-6 lg:bottom-0 lg:h-[min(420px,90%)] lg:max-w-none lg:w-auto"
                />
              </AnimatePresence>
            </div>

            {/* Content — right */}
            <div className="flex flex-1 flex-col justify-center px-6 pb-10 pt-4 text-center lg:px-12 lg:py-14 lg:text-left">
              <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl lg:text-[1.65rem]">
                We Have Small And Best O2 Plants Collection&apos;s
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/55 sm:text-[15px]">
                Lorem ipsum dolor sit amet consectetur. Feugiat ut aliquet sit
                pellentesque sollicitudin. Egestas viverra nibh enim etiam aenean
                nisl lorem interdum.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/55 sm:text-[15px]">
                Lorem ipsum dolor sit amet consectetur. Feugiat ut aliquet sit
                pellentesque sollicitudin. Egestas viverra nibh enim etiam aenean.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-full border border-white/50 px-8 py-2.5 text-sm text-white transition-colors hover:bg-white/5"
                >
                  Explore
                </motion.button>

                <div className="flex items-center gap-3 text-sm text-white/80">
                  <motion.button
                    type="button"
                    onClick={prev}
                    whileHover={{ scale: 1.1 }}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white/40 hover:text-white"
                    aria-label="Previous slide"
                  >
                    <HiChevronLeft />
                  </motion.button>
                  <span className="min-w-[3rem] text-center font-medium tracking-wide">
                    {String(active + 1).padStart(2, "0")}/{String(TOTAL_SLIDES).padStart(2, "0")}
                  </span>
                  <motion.button
                    type="button"
                    onClick={next}
                    whileHover={{ scale: 1.1 }}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white/40 hover:text-white"
                    aria-label="Next slide"
                  >
                    <HiChevronRight />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Pagination dots */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i % TOTAL_SLIDES)}
              aria-label={`Go to slide ${i + 1}`}
              className={`rounded-full transition-all ${
                i === active % 3
                  ? "h-1.5 w-8 bg-white"
                  : "h-2 w-2 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
