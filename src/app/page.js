import FeaturedMedicines from "@/components/homepage/FeaturedMedicines";
import HeroSection from "@/components/homepage/HeroSection";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedMedicines />
    </div>
  );
}
