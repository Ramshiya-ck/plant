import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

export default function ReviewCard({ className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.03 }}
      className={`rounded-[24px] border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-xl sm:rounded-[28px] sm:p-5 ${className}`}
    >
      <p className="text-sm font-semibold text-white sm:text-base">Alina Patel</p>
      <div className="mt-2 flex gap-0.5 text-amber-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar key={i} className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        ))}
      </div>
      <p className="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">
        Lorem ipsum dolor sit amet consectetur. Feugiat ut aliquet sit pellentesque
        sollicitudin.
      </p>
    </motion.div>
  );
}
