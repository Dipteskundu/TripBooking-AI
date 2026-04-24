import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import SearchBar from "@/components/sections/SearchBar";
import TrustedBrands from "@/components/sections/TrustedBrands";
import PopularDestinations from "@/components/sections/PopularDestinations";
import FeaturedTours from "@/components/sections/FeaturedTours";
import TopHotels from "@/components/sections/TopHotels";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/sections/Footer";
import PaymentPartners from "@/components/sections/PaymentPartners";

export default function Home() {
  return (
    <main className="flex-1">
      <Navbar />
      <Hero />
      <div className="full-bleed bg-[#eef2ff]">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <SearchBar />
          <TrustedBrands />
        </div>
      </div>
      <PopularDestinations />
      <FeaturedTours />
      <TopHotels />
      <CTASection />
      <PaymentPartners />
      <Footer />
    </main>
  );
}
