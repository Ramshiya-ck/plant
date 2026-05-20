import { motion } from "framer-motion";
import { HiPlay } from "react-icons/hi";
import { plant3 } from "../assets/images";
import ReviewCard from "./ReviewCard";
import { FeaturedProductCard } from "./ProductCard";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <motion.div
        className="container relative mx-auto min-h-screen px-6 pb-10 pt-28 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <div className="grid min-h-[calc(100vh-8rem)] grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-6">
          {/* ——— Left column: heading → text → buttons → review ——— */}
          <div className="flex flex-col justify-start lg:max-w-xl lg:justify-center lg:pr-4">
            <motion.div variants={item}>
              <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                Breath Natural
              </h1>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-5 max-w-md text-sm leading-relaxed text-white/60 sm:text-[15px]"
            >
              Lorem ipsum dolor sit amet consectetur. Feugiat ut aliquet sit
              pellentesque sollicitudin. Egestas viverra nibh enim etiam aenean
              nisl lorem interdum. Egestas viverra nibh enim etiam aenean nisl
              lorem interdum.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-7 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full border border-white/55 px-7 py-2.5 text-sm text-white transition-colors hover:bg-white/10"
              >
                Explore
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2.5 text-sm text-white/90"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/55">
                  <HiPlay className="ml-0.5 text-base" />
                </span>
                Live Demo...
              </motion.button>
            </motion.div>

            {/* Review card directly under buttons (left column) */}
            <motion.div variants={item} className="mt-8 w-full max-w-[260px]">
              <ReviewCard className="w-full" />
            </motion.div>
          </div>

          {/* ——— Right column: featured card aligned to bottom ——— */}
          <motion.div
            variants={item}
            className="flex items-end justify-center pb-4 lg:justify-end lg:pb-8"
          >
            <FeaturedProductCard image={plant3} className="sm:flex" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
