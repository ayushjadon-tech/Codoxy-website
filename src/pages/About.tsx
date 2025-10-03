import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TrustedBrands } from "@/components/TrustedBrands";
import TeamMembers from "@/components/TeamMembers";
import { ContactForm } from "@/components/ContactForm";
import { Card } from "@/components/ui/card";
import { Users, CheckCircle, Eye, TrendingUp, Shield } from "lucide-react";
import aboutMeeting from "@/assets/about-meeting.jpg";
import aboutTeamwork from "@/assets/about-teamwork.jpg";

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
                      that everyone grows together, creating lasting
                      partnerships and meaningful impact.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="border border-border/50 p-8 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">
                      Create Client Value & Deliver Excellence
                    </h3>
                    <p className="text-muted-foreground text-lg">
                      We exceed client expectations. Always. We're accountable
                      to ourselves and to every client and colleague. No
                      excuses! Ever. Excellence is our standard, not our goal.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="border border-border/50 p-8 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Eye className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Open Culture</h3>
                    <p className="text-muted-foreground text-lg">
                      We encourage healthy disagreements, debates and expression
                      of opinions but always remain committed to work towards a
                      common goal for the best results. Transparency and open
                      communication drive our success.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="border border-border/50 p-8 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">
                      Seek Balance & Have Fun
                    </h3>
                    <p className="text-muted-foreground text-lg">
                      Spend quality time with family and friends. Love what we
                      do and we do great stuff in a good way. That is how we're
                      balanced & have fun! Work-life balance is essential for
                      sustained excellence.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="border border-border/50 p-8 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">
                      Honesty, Modesty & Trust
                    </h3>
                    <p className="text-muted-foreground text-lg">
                      Neither growth, nor profit nor independence have any real
                      worth unless they are won through complete honesty and
                      probity. Amalgamated with showing natural modesty, common
                      sense and being attentive to others empower real openness
                      toward the widest possible sharing of ideas and
                      information.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Trusted Brands */}
        <TrustedBrands />

        {/* Team Members */}
        <TeamMembers />

        {/* Contact Form */}
        <ContactForm />
      </main>

      {/* ✅ Single footer at the bottom */}
      <Footer />
    </div>
  );
};

export default About;
