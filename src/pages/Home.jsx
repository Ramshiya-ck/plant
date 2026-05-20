import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import TopSelling from "../components/TopSelling";
import CustomerReviews from "../components/CustomerReviews";
import BestO2 from "../components/BestO2";
import Footer from "../components/Footer";
import { bg, plant2, plant4 } from "../assets/images";

const products = [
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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative min-h-screen overflow-x-hidden bg-[#07130b]"
    >
      {/* Full-page cinematic background — bg.png */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <motion.img
          src={bg}
          alt=""
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute left-1/2 top-[42%] h-[min(110vh,900px)] w-[min(140vw,1100px)] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain object-center opacity-90 sm:top-[40%]"
        />
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(20,80,45,0.35)_0%,_transparent_55%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#07130b]/20 via-[#07130b]/30 to-[#07130b]"
          aria-hidden
        />
        <motion.div
          className="absolute inset-0 bg-[#07130b]/25"
          aria-hidden
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <Hero />

        <section id="plants" className="relative pb-28 pt-4 sm:pt-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center text-2xl font-bold text-white sm:mb-20 sm:text-3xl"
          >
            Our Trendy plants
          </motion.h2>

          <div className="container mx-auto flex flex-col gap-12 px-6 sm:gap-16 lg:px-8">
            {products.map((product, index) => (
              <ProductCard key={index} {...product} index={index} />
            ))}
          </div>
        </section>

        <TopSelling />
        <CustomerReviews />
        <BestO2 />
        <Footer />
      </div>
    </motion.div>
  );
}
