import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Award, Clock, Users, Target } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Expertise and Experience",
    description: "Our team brings years of industry experience and cutting-edge knowledge to every project.",
  },
  {
    icon: Clock,
    title: "Quick Delivery",
    description: "We deliver high-quality solutions on time, every time, without compromising on excellence.",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    description: "Work with a dedicated team of professionals committed to your project's success.",
  },
  {
    icon: Target,
    title: "Goal-Oriented",
    description: "We align our services with your business goals to ensure maximum ROI and success.",
  },
];

export const WhyCodexy = () => {
  return (
    <section className="py-20 hero-gradient">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Why Codoxy?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Codoxy Solutions offers seamless staff augmentation and frontend development, 
            aligning with your business goals. Our experts provide cutting-edge technology 
            and unmatched expertise.
          </p>
          <Link to="/contact">
            <Button variant="cta" size="lg">
              Contact Us
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center border-border/50 bg-background/50 backdrop-blur-sm">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-lg font-semibold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};