import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Phone, Mail, Clock } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      alert("✅ Your message has been sent!");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } else {
      alert("❌ Something went wrong. Try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-orange-50 via-white to-gray-50 py-20 shadow-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-5xl font-extrabold text-primary mb-6 animate-fadeIn">
                Contact Us
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Talk to an expert and discover how Codoxy Solutions can help
                transform your business
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Contact Information */}
              <div className="animate-fadeInUp">
                <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Ready to take your project to the next level? Contact our team
                  of experts and let’s discuss how we can help you achieve your
                  goals.
                </p>

                <div className="space-y-6">
                  <Card className="border border-border/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-transform rounded-xl">
                    <CardHeader className="pb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Phone className="w-5 h-5 text-primary" />
                        </div>
                        <CardTitle className="text-lg">Phone</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        IND: (+91) 910-903-4529
                      </CardDescription>
                    </CardContent>
                  </Card>

                  <Card className="border border-border/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-transform rounded-xl">
                    <CardHeader className="pb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Mail className="w-5 h-5 text-primary" />
                        </div>
                        <CardTitle className="text-lg">Email</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        info@codoxysolutions.com
                      </CardDescription>
                    </CardContent>
                  </Card>

                  <Card className="border border-border/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-transform rounded-xl">
                    <CardHeader className="pb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <CardTitle className="text-lg">
                          Business Hours
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        Monday - Friday: 9:00 AM - 6:00 PM IST
                        <br />
                        Saturday - Sunday: Closed
                      </CardDescription>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white/80 backdrop-blur-md p-8 rounded-xl shadow-lg border border-primary/20 animate-fadeInUp">
                <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
