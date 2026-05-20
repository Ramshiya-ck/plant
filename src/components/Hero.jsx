import { motion } from "framer-motion";
import { HiPlay } from "react-icons/hi";
import { plant3 } from "../assets/images";
import ReviewCard from "./ReviewCard";
import { FeaturedProductCard } from "./ProductCard";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24"
    >
      <motion.div
        className="container relative z-10 mx-auto px-6 lg:px-8"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div
          variants={item}
          className="relative z-20 max-w-xl text-center lg:max-w-2xl lg:text-left"
        >
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Breath Natural
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
            Lorem ipsum dolor sit amet consectetur. Feugiat ut aliquet sit
            pellentesque sollicitudin. Egestas viverra nibh enim etiam aenean
            nisl lorem interdum. Egestas viverra nibh enim etiam aenean nisl
            lorem interdum.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full border border-white/50 px-7 py-2.5 text-sm text-white transition-colors hover:bg-white/5"
            >
              Explore
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2.5 text-sm text-white/90"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50">
                <HiPlay className="ml-0.5" />
              </span>
              Live Demo...
            </motion.button>
          </div>
        </motion.div>

        {/* Review card — mid left */}
        <ReviewCard className="absolute left-6 top-[52%] z-30 hidden w-[200px] md:block lg:left-10 lg:top-[48%] lg:w-[220px] xl:w-[240px]" />

        {/* Featured product — top right */}
        <div className="absolute right-4 top-28 z-30 hidden sm:block lg:right-10 lg:top-24">
          <FeaturedProductCard image={plant3} />
        </div>
      </motion.div>

      {/* Featured card — mobile */}
      <div className="relative z-20 mt-12 flex justify-center px-6 sm:hidden">
        <FeaturedProductCard image={plant3} />
      </div>
    </section>
  );
}
