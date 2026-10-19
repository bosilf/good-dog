import Hero from "@/components/heroes/Hero";
import Humans from "@/components/sections/Humans";
import Join from "@/components/sections/Join";
import Steps from "@/components/sections/Steps";
import Testimonials from "@/components/sections/Testimonials";
import TrustSection from "@/components/sections/TrustSection";

export default function Home() {
  return (
    <main>
      <Hero  />
      <TrustSection />
      <Steps />
      <Testimonials />
      <Humans />
      <Join />
    </main>
  );
}