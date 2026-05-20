import { motion } from "framer-motion";

export default function SectionTitle({ children, variant = "bracket" }) {
  if (variant === "corner") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12 flex justify-center sm:mb-16"
      >
        <div className="relative px-10 py-5 sm:px-14">
          <span
            className="absolute left-0 top-0 h-10 w-10 rounded-tl-sm border-l-2 border-t-2 border-lime-400/50 sm:h-12 sm:w-12"
            aria-hidden
          />
          <span
            className="absolute bottom-0 right-0 h-10 w-10 rounded-br-sm border-b-2 border-r-2 border-lime-400/50 sm:h-12 sm:w-12"
            aria-hidden
          />
          <h2 className="font-serif text-2xl font-semibold tracking-wide text-white sm:text-3xl">
            {children}
          </h2>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-12 flex items-center justify-center sm:mb-16"
    >
      <span
        className="mr-3 font-serif text-3xl leading-none text-emerald-400/35 sm:text-4xl"
        aria-hidden
      >
        [
      </span>
      <h2 className="font-serif text-2xl font-semibold tracking-wide text-white sm:text-3xl">
        {children}
      </h2>
      <span
        className="ml-3 font-serif text-3xl leading-none text-emerald-400/35 sm:text-4xl"
        aria-hidden
      >
        ]
      </span>
    </motion.div>
  );
}
