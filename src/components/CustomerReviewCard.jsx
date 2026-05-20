import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

function Avatar({ name, color }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${color}`}
    >
      {initials}
    </div>
  );
}

export default function CustomerReviewCard({
  name,
  review = "Lorem ipsum dolor sit amet consectetur. Feugiat ut aliquet sit pellentesque sollicitudin. Egestas viverra nibh enim etiam aenean nisl lorem interdum.",
  index = 0,
  avatarColor = "bg-emerald-700",
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-7"
    >
      <div className="flex items-start gap-3">
        <Avatar name={name} color={avatarColor} />
        <div>
          <p className="font-semibold text-white">{name}</p>
          <div className="mt-1 flex gap-0.5 text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar key={i} className="h-3 w-3" />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-5 text-center text-sm leading-relaxed text-white/55">{review}</p>
    </motion.article>
  );
}
