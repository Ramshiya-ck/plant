import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

function CardContent() {
  return (
    <>
      <p className="text-sm font-semibold text-white">Alina Patel</p>
      <div className="mt-2 flex gap-0.5 text-amber-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar key={i} className="h-3 w-3" />
        ))}
      </div>
      <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
        Lorem ipsum dolor sit amet consectetur. Feugiat ut aliquet sit pellentesque
        sollicitudin.
      </p>
    </>
  );
}

const cardClass =
  "rounded-[22px] border border-white/20 bg-black/25 p-4 shadow-2xl backdrop-blur-xl sm:rounded-[26px] sm:p-5";

export default function ReviewCard({ className = "", animate = false }) {
  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
        whileHover={{ scale: 1.03 }}
        className={`${cardClass} ${className}`}
      >
        <CardContent />
      </motion.div>
    );
  }

  return (
    <div className={`${cardClass} ${className}`}>
      <CardContent />
    </div>
  );
}
