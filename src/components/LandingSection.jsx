import { motion } from "framer-motion";
import Hero from "./Hero";
import ProductCard from "./ProductCard";
import { bg, plant2, plant4 } from "../assets/images";

const trendyPlants = [
  {
    image: plant2,
    title: "For Small Desk Ai Plant",
    description:
      "Lorem ipsum dolor sit amet consectetur. Feugiat ut aliquet sit pellentesque sollicitudin.",
    price: "Rs. 599/-",
    imagePosition: "left",
  },
  {
    image: plant4,
    title: "For Small Desk Ai Plant",
    description:
      "Lorem ipsum dolor sit amet consectetur. Feugiat ut aliquet sit pellentesque sollicitudin.",
    price: "Rs. 599/-",
    imagePosition: "right",
  },
];

export default function LandingSection() {
  return (
    <section id="landing" className="relative isolate overflow-hidden">
      {/* bg.png — full cover for hero + trendy plants */}
      <div className="pointer-events-none absolute inset-0 -z-10 min-h-full">
        <motion.img
          src={bg}
          alt=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1 }}
          className="absolute inset-0 h-full w-full min-h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#07130b]/30 via-[#07130b]/10 to-[#07130b]/80"
          aria-hidden
        />
      </div>

      <div className="relative z-10">
        <Hero />

        <div id="plants" className="relative pb-20 pt-4 sm:pb-28 sm:pt-6">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 text-center text-2xl font-bold text-white sm:mb-14 sm:text-3xl"
          >
            Our Trendy plants
          </motion.h2>

          <div className="container mx-auto flex flex-col gap-10 px-6 sm:gap-14 lg:px-8">
            {trendyPlants.map((product, index) => (
              <ProductCard key={index} {...product} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
