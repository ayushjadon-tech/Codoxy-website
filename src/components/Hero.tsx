import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.png";

export const Hero = () => {
  return (
    <section className="hero-gradient py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              HIRE EXPERIENCED{" "}
              <span className="text-primary">FRONTEND DEVELOPER</span>{" "}
              <span className="block">ON DEMAND</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
              Level Up Your Frontend Team with Our Staff Augmentation Services
            </p>
            <div className="mt-8">
              <Link to="/contact">
                <Button variant="cta" size="xl" className="text-base">
                  CONTACT US
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <img
                src={heroImage}
                alt="Professional technology collaboration"
                className="w-full max-w-lg h-auto rounded-full shadow-elegant hover:shadow-hover transition-smooth"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/10 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};