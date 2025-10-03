import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// Import images from assets
import productImg from "@/assets/service-product.jpg";
import qaImg from "@/assets/service-qa.jpg";
import supportImg from "@/assets/service-support.jpg";

const services = {
  "product-development": {
    title: "Product Development",
    image: productImg,
    intro: `Transform your ideas into reality with Codoxy's experts. From concept to deployment,
    our team ensures your IT solutions meet market demands. Whether it's software development,
    system integration, or digital transformation, we provide end-to-end services tailored
    to your business needs.`,
    highlights: [
      "At Codoxy, we pride ourselves on delivering solutions that exceed client expectations",
      "Our dedicated team works closely with you to understand your unique challenges and goals",
      "Leveraging the latest technologies, we create robust and scalable solutions",
    ],
    outro: `Experience the Codoxy difference through our client-centric approach. Trust us to be your
    partner in navigating the complex IT landscape and achieving sustained growth and innovation.`,
    testimonial: {
      quote: `Your team’s contributions in developing and supporting this project have been invaluable,
      and we couldn’t have done it without your team’s dedication. As we move forward, we would like
      to seek your continued support and collaboration to ensure the continued success of this project.`,
      author: "Ananth Gopinath",
      role: "Scikraft - Xpertmentor",
    },
  },

  "quality-assurance": {
    title: "Quality Assurance",
    image: qaImg,
    intro: `Achieve exceptional software quality with Codoxy's comprehensive quality assurance services.
    Our reliable testing and QA processes ensure flawless performance and unparalleled reliability
    for your applications.`,
    highlights: [
      "Our QA team utilizes state-of-the-art tools and methodologies",
      "Manual, automated, performance, security, and usability testing",
      "Identify and resolve issues early in the development cycle",
      "Detailed reporting provides actionable insights for high standards",
    ],
    outro: `At Codoxy, we integrate QA seamlessly into your workflow, promoting a culture of continuous
    improvement and excellence.`,
    testimonial: {
      quote: `Impressed by the seamless integration of new systems by Codoxy Solutions. Their approach to
      project management and implementation is commendable. They not only upgraded our IT infrastructure
      but also provided thorough training to our staff, ensuring a smooth transition.`,
      author: "Vinay",
      role: "Zerozilla",
    },
  },

  "support-and-maintenance": {
    title: "Support & Maintenance",
    image: supportImg,
    intro: `Maintain seamless system operations with our expert support and maintenance services.
    Our reliable IT support ensures optimal performance and maximum efficiency.`,
    highlights: [
      "Proactive monitoring to identify and resolve issues before they impact your business",
      "Regular maintenance to keep your systems updated and secure",
      "24/7 support to address any technical issues swiftly and efficiently",
      "Customized maintenance plans tailored to your specific needs",
    ],
    outro: `With our expert team, you can focus on your core business activities while we take care of
    your IT infrastructure.`,
    testimonial: {
      quote: `I can’t recommend Codoxy Solutions enough! Their team possesses an in-depth understanding
      of the IT landscape and was able to tailor their services to our unique requirements. A trustworthy
      and proficient IT partner!`,
      author: "Manohar Gowda",
      role: "Astaytech",
    },
  },
};

const ServiceDetail = () => {
  const { id } = useParams();
  const service = services[id as keyof typeof services];

  if (!service) {
    return <p className="text-center py-20">Service not found.</p>;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* ✅ Header */}
      <Header />

      <main>
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left: Content */}
            <div className="lg:col-span-2">
              {/* Hero Image */}
              <img
                src={service.image}
                alt={service.title}
                className="rounded-2xl shadow-xl mb-10 w-full object-cover"
              />

              {/* Heading */}
              <h2 className="text-4xl font-bold mb-6 text-gray-800">
                We Ensure The Best Service
              </h2>

              {/* Intro */}
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                {service.intro}
              </p>

              {/* Highlights */}
              <ul className="space-y-4 mb-10">
                {service.highlights.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-orange-500 mt-1">✔</span>
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Outro */}
              <p className="text-lg text-gray-600 leading-relaxed mb-10">
                {service.outro}
              </p>

              {/* Testimonial */}
              {service.testimonial && (
                <div className="bg-white border-l-4 border-orange-500 rounded-xl p-6 shadow-md">
                  <p className="italic text-gray-700 mb-4">
                    “{service.testimonial.quote}”
                  </p>
                  <p className="font-bold text-gray-900">{service.testimonial.author}</p>
                  <p className="text-sm text-gray-500">{service.testimonial.role}</p>
                </div>
              )}
            </div>
            
            {/* Right: Sidebar */}
            <div className="space-y-4">
              {Object.entries(services).map(([key, s]) => (
                <Link key={key} to={`/services/${key}`}>
                  <div
                    className={`p-4 rounded-lg border text-lg font-semibold flex justify-between items-center transition shadow-sm
                    ${
                      id === key
                        ? "bg-gradient-to-r from-orange-500 to-orange-400 text-white shadow-md"
                        : "bg-white hover:shadow-md hover:border-orange-300 text-gray-700"
                    }`}
                  >
                    {s.title}
                    <span>{id === key ? "→" : "›"}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ✅ Footer */}
      <Footer />
    </div>
  );
};

export default ServiceDetail;
