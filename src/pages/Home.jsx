import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import TopSelling from "../components/TopSelling";
import CustomerReviews from "../components/CustomerReviews";
import BestO2 from "../components/BestO2";
import Footer from "../components/Footer";
import { bg, plant2, plant4 } from "../assets/images";

/* Exact models from design — do not swap */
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

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07130b]">
      {/* bg.png — full viewport cover */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        <img
          src={bg}
          alt=""
          className="h-full w-full object-cover object-[center_42%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#07130b]/25 via-[#07130b]/15 to-[#07130b]/90"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(8,30,18,0.2)_0%,_transparent_70%)]"
          aria-hidden
        />
      </motion.div>

      <div className="relative z-10">
        <Navbar />
        <Hero />

        {/* Our Trendy plants — exact reference block */}
        <section id="plants" className="relative pb-20 pt-2 sm:pb-28">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-20 mb-10 text-center text-2xl font-bold text-white sm:mb-14 sm:text-3xl"
          >
            Our Trendy plants
          </motion.h2>

          <div className="container relative z-20 mx-auto flex flex-col gap-10 px-6 sm:gap-14 lg:px-8">
            {trendyPlants.map((product, index) => (
              <ProductCard key={index} {...product} index={index} />
            ))}
          </div>
        </section>

        {/* Lower sections — subtle dark veil so content stays readable over bg */}
        <div className="relative bg-[#07130b]/75 backdrop-blur-[2px]">
          <TopSelling />
          <CustomerReviews />
          <BestO2 />
          <Footer />
        </div>
      </div>
    </div>
  );
}
