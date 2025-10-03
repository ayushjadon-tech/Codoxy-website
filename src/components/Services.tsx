import { Button } from "@/components/ui/button";
import { Package, Shield, Settings } from "lucide-react";
import targetIcon from "@/assets/target-icon.png";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Package,
    title: "Product Development",
    description: "Transform your ideas into reality with Codoxy's expertise",
    link: "/services/product-development",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Achieve exceptional software quality with Codoxy",
    link: "/services/quality-assurance",
  },
  {
    icon: Settings,
    title: "Support & Maintenance",
    description: "Maintain seamless system operations with our expert team",
    link: "/services/support-and-maintenance",
  },
];

export const Services = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Elevate Your Enterprise with Our{" "}
            <span className="text-primary">IT Expertise</span>
          </h2>
        </div>

        {/* Layout: Left image + Right services */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Target Graphic */}
          <div className="flex justify-center lg:justify-start">
            <img
              src={targetIcon}
              alt="Target achievement icon"
              className="w-80 h-80 object-contain"
            />
          </div>

          {/* Right - Service Cards */}
<div className="space-y-6">
  {services.map((service, index) => (
    <div
      key={index}
      className="flex items-center justify-between bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 border-l-4 border-orange-500"
    >
      {/* Left side - Icon + Text */}
      <div className="flex items-center gap-4">
        {/* Icon */}
        <service.icon className="w-10 h-10 text-black" strokeWidth={1.5} />

        {/* Text */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700">
            {service.title}
          </h3>
          <p className="text-sm text-gray-500">
            {service.description}
          </p>
        </div>
      </div>

      {/* Right side - Link */}
      <Link
        to={service.link}
        className="text-orange-600 font-semibold hover:underline ml-4"
      >
        View More →
      </Link>
    </div>
  ))}
</div>

        </div>

        {/* Case Studies CTA */}
        <div className="flex justify-center mt-16">
          <div className="w-full max-w-5xl bg-gradient-to-r from-orange-600 to-orange-400 rounded-full shadow-lg px-8 py-6 flex flex-col md:flex-row items-center justify-between">
            {/* Text Section */}
            <div className="text-center md:text-left">
              <p className="text-white font-semibold text-sm md:text-base mb-1">
                Discover our case studies and learn how we transformed challenges into success
              </p>
              <h3 className="text-black text-xl md:text-2xl font-bold">
                Uncover Our Proven Solutions
              </h3>
            </div>

            {/* Button */}
            <div className="mt-4 md:mt-0">
              <Link to="/case-studies">
                <Button
                  className="rounded-full border border-white text-white bg-transparent hover:bg-white hover:text-orange-600 px-6 py-2 font-semibold transition"
                >
                  VIEW
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
