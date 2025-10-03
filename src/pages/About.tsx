import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TrustedBrands } from "@/components/TrustedBrands";
import { ContactForm } from "@/components/ContactForm";
import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  CheckCircle,
  Eye,
  TrendingUp,
  Shield,
  Linkedin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import aboutMeeting from "@/assets/about-meeting.jpg";
import aboutTeamwork from "@/assets/about-teamwork.jpg";

// 👇 shared team data
import { teamMembers } from "@/data/teamMembers";

import Slider, { CustomArrowProps } from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// 🔹 Custom Next Arrow
const NextArrow = ({ onClick }: CustomArrowProps) => {
  return (
    <div
      className="absolute -right-6 top-1/2 transform -translate-y-1/2 
                 flex items-center justify-center w-12 h-12 sm:w-10 sm:h-10
                 bg-red-500 hover:bg-red-600 rounded-full shadow-lg cursor-pointer z-10"
      onClick={onClick}
    >
      <ChevronRight className="w-6 h-6 text-white" />
    </div>
  );
};

// 🔹 Custom Prev Arrow
const PrevArrow = ({ onClick }: CustomArrowProps) => {
  return (
    <div
      className="absolute -left-6 top-1/2 transform -translate-y-1/2 
                 flex items-center justify-center w-12 h-12 sm:w-10 sm:h-10
                 bg-blue-500 hover:bg-blue-600 rounded-full shadow-lg cursor-pointer z-10"
      onClick={onClick}
    >
      <ChevronLeft className="w-6 h-6 text-white" />
    </div>
  );
};

const About = () => {
  return (
    <div className="min-h-screen">
      {/* ✅ Global Header */}
      <Header />

      <main>
        {/* Who We Are Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <div className="w-1 h-16 bg-primary mb-6"></div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  Who We Are
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  Reach for greater heights. That's been our motto since day one.
                  In an industry where standards often stagnate, we've remained
                  dedicated to elevating expectations.
                </p>
                <p className="text-lg text-muted-foreground">
                  Codoxy Solutions is a leading IT services provider committed to
                  delivering innovative solutions and exceptional service. Our
                  team of experts brings extensive experience and a passion for
                  technology to every project, ensuring that we meet and exceed
                  our clients' expectations.
                </p>
              </div>
              <div>
                <img
                  src={aboutTeamwork}
                  alt="Team collaboration and partnership"
                  className="rounded-lg shadow-elegant w-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <img
                  src={aboutMeeting}
                  alt="Professional business meeting"
                  className="rounded-lg shadow-elegant w-full"
                />
              </div>
              <div className="order-1 lg:order-2">
                <div className="text-primary text-sm font-medium mb-2">
                  Enterprise Innovation. Done Better.
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-muted-foreground">
                  Acceleration is now a constant. Our mission is to build
                  intelligent platforms that unlock meaningful experiences,
                  enabling authentic interactions between our clients and their
                  customers. We fulfill this by creating value in clients'
                  digital journeys by applying intelligence to customer-facing
                  technologies, processes, and applications.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Unlock Your Potential Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Unlock Your Potential with{" "}
                <span className="text-primary">Codoxy</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                At Codoxy, we empower businesses to reach new heights. Our
                innovative solutions, expert team, and cutting-edge technologies
                enable you to optimize IT infrastructure, integrate advanced
                tools, and develop custom software.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Innovative Solutions
                </h3>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Expert Team</h3>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Custom Software Development
                </h3>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Efficient IT Infrastructure
                </h3>
              </div>
            </div>
          </div>
        </section>

        {/* Codoxy Core Values */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Codoxy Core <span className="text-primary">Values</span>
              </h2>
            </div>

            {/* Example Core Value */}
            <div className="space-y-8 max-w-4xl mx-auto">
              <Card className="border border-border/50 p-8 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Grow Together</h3>
                    <p className="text-muted-foreground text-lg">
                      We empower and activate people and businesses to reach
                      their full potential. Our collaborative approach ensures
                      that everyone grows together.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Trusted Brands */}
        <TrustedBrands />

        {/* Team Members Slider */}
        <section className="py-20 bg-background relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">
                Meet Our <span className="text-primary">Team</span>
              </h2>
            </div>

            <Slider
              dots={true}
              infinite={true}
              speed={500}
              slidesToShow={3}
              slidesToScroll={1}
              nextArrow={<NextArrow />}
              prevArrow={<PrevArrow />}
              responsive={[
                { breakpoint: 1024, settings: { slidesToShow: 2 } },
                { breakpoint: 640, settings: { slidesToShow: 1 } },
              ]}
            >
              {teamMembers.map((member) => (
                <div key={member.id} className="px-4">
                  <Card className="bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 border-none shadow-lg text-center overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/80 via-yellow-400/80 to-yellow-500/80 backdrop-blur-sm"></div>
                    <CardContent className="p-6 relative z-10">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-32 h-32 mx-auto object-cover rounded-lg shadow-md mb-6"
                      />
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {member.name}
                      </h3>
                      <p className="text-sm text-gray-700 mb-4">{member.role}</p>
                      <p className="text-xs text-gray-600 mb-4">
                        {member.description}
                      </p>
                      <div className="flex justify-center">
                        <Linkedin className="w-4 h-4 text-gray-800" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </Slider>
          </div>
        </section>

        {/* Contact Form */}
        <ContactForm />
      </main>

      {/* ✅ Single footer at the bottom */}
      <Footer />
    </div>
  );
};

export default About;
