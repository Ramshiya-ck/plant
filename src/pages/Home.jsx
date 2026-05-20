import Navbar from "../components/Navbar";
import LandingSection from "../components/LandingSection";
import TopSelling from "../components/TopSelling";
import CustomerReviews from "../components/CustomerReviews";
import BestO2 from "../components/BestO2";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="overflow-x-hidden bg-[#07130b]">
      <Navbar />

      {/* Landing: Hero + Our Trendy plants — bg.png only here */}
      <LandingSection />

      {/* Below landing: solid dark sections (no bg.png) */}
      <div className="relative bg-[#07130b]">
        <TopSelling />
        <CustomerReviews />
        <BestO2 />
        <Footer />
      </div>
    </div>
  );
}
