import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { ClientTestimonials } from "@/components/ClientTestimonials";
import { TrustedBrands } from "@/components/TrustedBrands";
import { WhyCodexy } from "@/components/WhyCodexy";
import { Footer } from "@/components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyCodexy />
        <ClientTestimonials />
        <TrustedBrands />
      </main>
      <Footer />
    </div>
  );
};

export default Home;