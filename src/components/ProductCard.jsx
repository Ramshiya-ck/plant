import { motion } from "framer-motion";
import { HiOutlineShoppingBag, HiArrowRight } from "react-icons/hi";

const floatTransition = {
  duration: 4,
  repeat: Infinity,
  ease: "easeInOut",
};

export function FeaturedProductCard({ image, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      whileHover={{ scale: 1.02 }}
      className={`relative flex w-full max-w-[220px] flex-col items-center rounded-[36px] border border-white/20 bg-white/10 px-5 pb-6 pt-16 shadow-2xl backdrop-blur-xl sm:max-w-[240px] lg:max-w-[255px] ${className}`}
    >
      <motion.img
        src={image}
        alt="Calathea plant"
        animate={{ y: [0, -10, 0] }}
        transition={floatTransition}
        className="absolute -top-[4.5rem] left-1/2 h-44 w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-2xl sm:-top-24 sm:h-[13.5rem]"
      />
      <p className="mt-2 text-center text-xs text-white/60">Trendy House Plant</p>
      <div className="mt-1 flex items-center gap-1">
        <h3 className="text-center text-lg font-bold text-white sm:text-xl">
          Calathea plant
        </h3>
        <HiArrowRight className="text-white/70" />
      </div>
      <motion.button
        type="button"
        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,255,255,0.15)" }}
        whileTap={{ scale: 0.98 }}
        className="mt-4 rounded-full border border-white/40 px-6 py-2 text-xs font-medium text-white transition-colors hover:border-white/70 hover:bg-white/5"
      >
        Buy Now
      </motion.button>
      <motion.div className="mt-5 flex gap-2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full bg-white/40 transition-all ${
              i === 0 ? "w-4 bg-white/80" : "w-1.5"
            }`}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function ProductCard({
  image,
  title = "For Small Desk Ai Plant",
  description = "Lorem ipsum dolor sit amet consectetur. Feugiat ut aliquet sit pellentesque sollicitudin.",
  price = "Rs. 599/-",
  imagePosition = "left",
  index = 0,
}) {
  const isLeft = imagePosition === "left";

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      whileHover={{ scale: 1.01 }}
      className={`relative flex min-h-[200px] w-full flex-col overflow-visible rounded-[50px] border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl sm:min-h-[220px] lg:min-h-[240px] ${
        isLeft ? "lg:flex-row" : "lg:flex-row-reverse"
      }`}
    >
      {/* Plant image */}
      <div
        className={`relative flex shrink-0 items-end justify-center px-6 pt-8 lg:w-[42%] lg:px-8 lg:pt-0 ${
          isLeft ? "lg:justify-start" : "lg:justify-end"
        }`}
      >
        <motion.img
          src={image}
          alt={title}
          animate={{ y: [0, -12, 0] }}
          transition={{ ...floatTransition, delay: index * 0.3 }}
          className={`relative z-10 h-44 w-auto max-w-[220px] object-contain drop-shadow-2xl sm:h-56 lg:absolute lg:-bottom-8 ${
            isLeft ? "lg:-left-6 lg:max-w-[260px]" : "lg:-right-6 lg:max-w-[260px]"
          }`}
        />
      </div>

      {/* Content */}
      <div
        className={`flex flex-1 flex-col justify-center gap-3 px-6 pb-8 pt-2 text-center sm:px-8 sm:pb-10 lg:py-10 lg:text-left ${
          isLeft ? "lg:pl-4 lg:pr-10" : "lg:pl-10 lg:pr-4"
        }`}
      >
        <h3 className="text-lg font-bold text-white sm:text-xl lg:text-2xl">{title}</h3>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-white/65 lg:mx-0">
          {description}
        </p>
        <p className="text-base font-semibold text-white sm:text-lg">{price}</p>
        <div className="mt-1 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05, boxShadow: "0 0 24px rgba(74,222,128,0.2)" }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full border border-white/30 bg-[#0a1f14]/70 px-8 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-[#0d281a]/90"
          >
            Buy Now
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-white/5 text-lg text-white transition-colors hover:border-white/50 hover:bg-white/10"
            aria-label="Add to cart"
          >
            <HiOutlineShoppingBag />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
