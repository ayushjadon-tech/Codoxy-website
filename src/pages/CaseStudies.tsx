import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { caseStudies } from "./CaseStudyDetail"; // ✅ reuse the same data

const CaseStudies = () => {
  const caseStudyKeys = Object.keys(caseStudies);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <section className="relative h-[300px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl font-extrabold mb-4">Case Studies</h1>
          <p className="max-w-2xl mx-auto text-lg opacity-90">
            Explore how Codoxy has delivered modern, scalable, and impactful solutions to clients worldwide.
          </p>
        </div>
      </section>

      {/* Grid */}
      <main className="container mx-auto px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {caseStudyKeys.map((id) => {
            const study = caseStudies[id];
            return (
              <div
                key={id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition overflow-hidden flex flex-col"
              >
                <img
                  src={study.image}
                  alt={study.title}
                  className="h-48 w-full object-cover"
                />
                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-2xl font-bold text-gray-800 mb-3">
                    {study.title}
                  </h2>
                  <p className="text-gray-600 mb-6 line-clamp-3">{study.overview}</p>
                  <div className="mt-auto">
                    <Link to={`/case-studies/${id}`}>
                      <button className="w-full py-2 px-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition">
                        Read More →
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudies;
