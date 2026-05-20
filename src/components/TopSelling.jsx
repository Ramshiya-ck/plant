import SectionTitle from "./SectionTitle";
import TopSellingCard from "./TopSellingCard";
import {
  plant2,
  plant3,
  plant4,
  plant5,
  plant6,
  plant7,
} from "../assets/images";

const topSellingProducts = [
  { image: plant3, title: "Calathea plant", price: "Rs. 309/-" },
  { image: plant2, title: "Desk plant", price: "Rs. 309/-" },
  { image: plant5, title: "Calathea ai plant", price: "Rs. 309/-" },
  { image: plant6, title: "Cal 874 plant", price: "Rs. 309/-" },
  { image: plant7, title: "Show plant", price: "Rs. 359/-" },
  { image: plant4, title: "Calat 02 plant", price: "Rs. 309/-" },
];

export default function TopSelling() {
  return (
    <section id="top-selling" className="relative bg-[#07130b] py-16 sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[70%] -translate-x-1/2 rounded-full bg-emerald-600/10 blur-[100px]" />

      <div className="container relative z-10 mx-auto px-6 lg:px-8">
        <SectionTitle>Our Top Selling</SectionTitle>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3 lg:gap-12">
          {topSellingProducts.map((product, index) => (
            <TopSellingCard key={product.title} {...product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
