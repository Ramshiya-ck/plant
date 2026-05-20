import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import CustomerReviewCard from "./CustomerReviewCard";

const reviews = [
  {
    name: "Main Josi",
    avatarColor: "bg-emerald-800",
  },
  {
    name: "Alina Thakur",
    avatarColor: "bg-teal-800",
  },
  {
    name: "Max Makvana",
    avatarColor: "bg-green-900",
  },
];

export default function CustomerReviews() {
  return (
    <section id="reviews" className="relative bg-[#0a1610] pb-24 pt-8 sm:pb-32 sm:pt-12">
      <motion.div
        className="pointer-events-none absolute bottom-0 left-1/2 h-48 w-[60%] -translate-x-1/2 rounded-full bg-emerald-700/10 blur-[80px]"
        aria-hidden
      />

      <motion.div className="container relative z-10 mx-auto px-6 lg:px-8">
        <SectionTitle variant="corner">Customer Review</SectionTitle>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {reviews.map((review, index) => (
            <CustomerReviewCard key={review.name} {...review} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
