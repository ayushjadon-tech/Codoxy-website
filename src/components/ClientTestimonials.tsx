import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    text: "I can't recommend Codoxy Solutions enough! Their team possesses an in-depth understanding of the IT landscape and was able to tailor their services to our unique requirements. From developing websites to software development, they have consistently delivered top-notch solutions that have helped us stay ahead in our industry. A huge shoutout to Codoxy Solutions for their exceptional service! They rescued us from a critical data loss situation and implemented robust data backup solutions.",
    author: "Manohar Gowda",
    company: "Asteyatech"
  },
  {
    text: "Working with Codoxy has been a game-changer for our business. Their expertise in software development and their commitment to delivering quality solutions on time has exceeded our expectations. The team's professionalism and technical skills are outstanding.",
    author: "Sarah Johnson",
    company: "TechCorp"
  },
  {
    text: "Codoxy Solutions transformed our digital presence completely. Their innovative approach to problem-solving and dedication to client success is remarkable. We've seen significant improvements in our system performance since partnering with them.",
    author: "David Chen",
    company: "InnovateTech"
  }
];

export const ClientTestimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 hero-gradient">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our Clients <span className="text-primary">Speak</span>
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="icon"
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 hover:bg-primary/10"
          >
            <ChevronLeft className="w-6 h-6 text-primary" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 hover:bg-primary/10"
          >
            <ChevronRight className="w-6 h-6 text-primary" />
          </Button>

          {/* Testimonial Content */}
          <div className="relative bg-background rounded-3xl p-8 md:p-12 shadow-elegant transition-smooth">
            {/* Quote Icon */}
            <div className="text-center mb-8">
              <Quote className="w-16 h-16 mx-auto text-muted-foreground" />
            </div>

            {/* Testimonial Text */}
            <p className="text-lg md:text-xl text-center text-foreground leading-relaxed mb-8 animate-fade-in">
              {currentTestimonial.text}
            </p>

            {/* Speech Bubble Arrow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full">
              <div className="w-0 h-0 border-l-[20px] border-r-[20px] border-t-[20px] border-l-transparent border-r-transparent border-t-background"></div>
            </div>
          </div>

          {/* Author Information */}
          <div className="text-center mt-8">
            <h4 className="text-xl font-semibold text-primary mb-2">
              {currentTestimonial.author}
            </h4>
            <p className="text-muted-foreground">
              {currentTestimonial.company}
            </p>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-smooth ${
                  index === currentIndex ? 'bg-primary' : 'bg-muted-foreground/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};