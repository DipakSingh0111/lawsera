import AboutUs from "@/components/common/AboutUs";
import HeroBanner from "@/components/common/HeroBanner";
import Blog from "@/components/homeSections/Blog";
import Process from "@/components/homeSections/Process";
import Services from "@/components/homeSections/Services";
import Team from "@/components/homeSections/Team";
import Testimonials from "@/components/homeSections/Testimonials";

export default function Home() {
  return (
    <div>
      <HeroBanner />
      <AboutUs />
      <Services />
      <Team />
      <Testimonials />
      <Process />
      <Blog />
    </div>
  );
}
