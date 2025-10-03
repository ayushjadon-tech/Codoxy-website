import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Upload } from "lucide-react";
import { useRef } from "react";
import emailjs from "emailjs-com";

const positions = [
  "Jr. Java Developer",
  "Sr. Next.js Developer",
  "QA Role",
  "System Design",
];

const benefits = [
  "Innovative Environment",
  "Professional Growth",
  "Collaborative Culture",
  "Competitive Benefits",
];

const Career = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formRef.current) return;

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID!, 
        "template_urm6068", 
        formRef.current, 
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY!
      )
      .then(
        () => {
          alert("Application submitted successfully!");
          formRef.current?.reset();
        },
        (error) => {
          alert("Failed to submit application. Please try again.");
          console.error("EmailJS error:", error);
        }
      );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Header />
      <main className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-extrabold text-primary mb-4">
              Join Us at Codoxy Solutions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Be part of a team that drives innovation and excellence in the IT
              industry. Let’s grow together and build the future of technology!
            </p>
          </div>

          {/* Benefits Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Why Work with Us?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="p-6 rounded-lg bg-white shadow-md hover:shadow-lg transition-shadow border border-border flex items-center gap-4"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary rounded-full">
                    ✅
                  </div>
                  <span className="text-lg font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Application Form */}
          <div className="bg-white/80 backdrop-blur-md p-10 rounded-xl shadow-lg border border-primary/20">
            <p className="text-foreground mb-8 italic text-center">
              Fill out the form below to apply for a position with us.
            </p>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              {/* Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground">
                    Name*
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    required
                    className="bg-background border-border focus:border-primary focus:ring-2 focus:ring-primary/30 transition"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground">
                    E-Mail*
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    required
                    className="bg-background border-border focus:border-primary focus:ring-2 focus:ring-primary/30 transition"
                  />
                </div>
              </div>

              {/* Phone & LinkedIn */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    className="bg-background border-border focus:border-primary focus:ring-2 focus:ring-primary/30 transition"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="linkedin" className="text-foreground">
                    LinkedIn Profile
                  </Label>
                  <Input
                    id="linkedin"
                    name="linkedin"
                    placeholder="Enter your LinkedIn profile URL"
                    className="bg-background border-border focus:border-primary focus:ring-2 focus:ring-primary/30 transition"
                  />
                </div>
              </div>

              {/* Portfolio & Position */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="portfolio" className="text-foreground">
                    Portfolio
                  </Label>
                  <Input
                    id="portfolio"
                    name="portfolio"
                    placeholder="Enter your portfolio URL"
                    className="bg-background border-border focus:border-primary focus:ring-2 focus:ring-primary/30 transition"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="position" className="text-foreground">
                    Position
                  </Label>
                  <Select name="position">
                    <SelectTrigger className="bg-background border-border focus:border-primary focus:ring-2 focus:ring-primary/30 transition">
                      <SelectValue placeholder="Select Position" />
                    </SelectTrigger>
                    <SelectContent>
                      {positions.map((position, index) => (
                        <SelectItem key={index} value={position}>
                          {position}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Cover Letter */}
              <div className="space-y-2">
                <Label htmlFor="cover_letter" className="text-foreground">
                  Cover Letter
                </Label>
                <Textarea
                  id="cover_letter"
                  name="cover_letter"
                  placeholder="Write your cover letter here..."
                  className="min-h-32 bg-background border-border focus:border-primary focus:ring-2 focus:ring-primary/30 transition"
                />
              </div>

              {/* Buttons */}
              <div className="pt-6 flex justify-between items-center">
                <Button
                  type="button"
                  className="bg-secondary hover:bg-secondary/80 text-foreground border border-border flex items-center gap-2 px-4 py-2 rounded-lg transition"
                >
                  <Upload className="w-4 h-4" />
                  Upload Resume
                </Button>

                <Button
                  type="submit"
                  className="bg-gradient-to-r from-primary to-orange-500 hover:opacity-90 text-white px-8 py-3 rounded-lg shadow-md transition"
                >
                  Submit Application
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Career;
