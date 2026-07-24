import CustomerTestimonials from "@/components/homepage/CustomerTestimonials";
import FAQ from "@/components/homepage/FAQ";
import FeaturedMedicines from "@/components/homepage/FeaturedMedicines";
import HeroSection from "@/components/homepage/HeroSection";
import MedicineCategories from "@/components/homepage/MedicineCategories";
import Newsletter from "@/components/homepage/Newsletter";
import PlatformStatistics from "@/components/homepage/PlatformStatistics";
import TrustedPharmacists from "@/components/homepage/TrustedPharmacists";
import WhyChoosePharmInova from "@/components/homepage/WhyChoosePharmInova";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedMedicines />
      <MedicineCategories />
      <WhyChoosePharmInova />
      <TrustedPharmacists />
      <PlatformStatistics />
      <CustomerTestimonials />
      <FAQ />
      <Newsletter />
    </div>
  );
}
