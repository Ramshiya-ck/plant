import { motion } from "framer-motion";
import { HiOutlineShoppingBag } from "react-icons/hi";

const floatTransition = {
  duration: 4,
  repeat: Infinity,
  ease: "easeInOut",
};

export default function TopSellingCard({
  image,
  title,
  description = "Lorem ipsum dolor sit amet consectetur. Feugiat ut aliquet sit pellentesque sollicitudin.",
  price = "Rs. 309/-",
  index = 0,
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-visible rounded-3xl border border-white/10 bg-white/5 px-5 pb-6 pt-2 shadow-2xl backdrop-blur-xl"
    >
      <motion.img
        src={image}
        alt={title}
        animate={{ y: [0, -8, 0] }}
        transition={{ ...floatTransition, delay: index * 0.2 }}
        className="relative z-10 mx-auto h-40 w-full max-w-[200px] object-contain object-bottom drop-shadow-xl transition-transform duration-300 group-hover:scale-105 sm:h-44"
      />

      <h3 className="mt-3 text-center font-serif text-xl font-semibold text-white sm:text-2xl">
        {title}
      </h3>
      <p className="mt-2 line-clamp-2 px-1 text-center text-xs leading-relaxed text-white/50 sm:text-sm">
        {description}
      </p>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-white sm:text-base">{price}</span>
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/5 text-lg text-white transition-colors hover:border-white/40 hover:bg-white/10"
          aria-label={`Add ${title} to cart`}
        >
          <HiOutlineShoppingBag />
        </motion.button>
      </div>
    </motion.article>
  );
}
