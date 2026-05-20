import { motion } from "framer-motion";
import { HiPlay } from "react-icons/hi";
import { plant3 } from "../assets/images";
import ReviewCard from "./ReviewCard";
import { FeaturedProductCard } from "./ProductCard";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <motion.div
        className="container relative mx-auto min-h-screen px-6 lg:px-8"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Breath Natural — top left */}
        <motion.div
          variants={item}
          className="relative z-20 max-w-lg pt-28 text-center sm:pt-32 lg:max-w-xl lg:pt-36 lg:text-left"
        >
          <h1 className="text-[2.5rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Breath Natural
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-white/60 sm:text-[15px]">
            Lorem ipsum dolor sit amet consectetur. Feugiat ut aliquet sit
            pellentesque sollicitudin. Egestas viverra nibh enim etiam aenean
            nisl lorem interdum. Egestas viverra nibh enim etiam aenean nisl
            lorem interdum.
          </p>
          <motion.div className="mt-8 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full border border-white/50 bg-[#07130b]/30 px-8 py-2.5 text-sm text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              Explore
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2.5 text-sm text-white/90"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-[#07130b]/20 backdrop-blur-sm">
                <HiPlay className="ml-0.5" />
              </span>
              Live Demo...
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Alina Patel review — mid left */}
        <ReviewCard className="absolute left-4 top-[50%] z-30 hidden w-[210px] md:block lg:left-8 lg:top-[46%] lg:w-[230px]" />

        {/* Calathea featured card — top right (plant3 only) */}
        <motion.div
          variants={item}
          className="absolute right-4 top-24 z-30 hidden sm:block lg:right-10 lg:top-20"
        >
          <FeaturedProductCard image={plant3} />
        </motion.div>
      </motion.div>

      {/* Mobile featured card */}
      <div className="relative z-20 flex justify-center px-6 pb-8 pt-4 sm:hidden">
        <FeaturedProductCard image={plant3} />
      </div>
    </section>
  );
}
