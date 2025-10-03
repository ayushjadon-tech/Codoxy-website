import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

/** Shared data + type */
export interface CaseStudy {
  title: string;
  image: string;
  overview: string;
  implementation: string[];
  businessProblem: string;
  modernization: string[];
  results: string[];
}

export const caseStudies: Record<string, CaseStudy> = {
  wcs: {
    title: "WCS",
    image: "/src/assets/case-wcs.jpg",
    overview: `
      Washington Consular Services (WCS) offers document legalization and authentication
      services to businesses of all sizes and individuals across various industries,
      backed by over 40 years of experience.
    `,
    implementation: [
      "Industry: Professional Services",
      "Documents Authenticated: Legalized & authenticated more than 500,000 Documents",
      "Transactions Per Day: 25",
      "Location: Maryland, USA",
      "Technical Team Size: 6 Members",
      "Technology: C#, .NET, AngularJS, Web API, SQL Server, SAGE Accounting",
    ],
    businessProblem: `
      A disjointed business process required significant manual intervention and repetitive data entry,
      resulting in frequent errors, process delays, revenue loss, and a poor customer experience.
    `,
    modernization: [
      "Provided more features, scalability, maintainability, and security",
      "Improved customer experience and generated new revenue opportunities",
      "Reduced revenue leakages and cost of customer service",
      "Universally accessible from anywhere",
      "Automated interaction with downstream systems, payment gateway, and shipping companies",
    ],
    results: [
      "Wizard style order placement",
      "Online quotation and payment",
      "Self-service order tracking and modification",
      "Automated workflow with manual override",
      "Automatic customer creation and order entry in accounting system",
      "Integrated shipping label generation",
      "Integrated barcode reader",
    ],
  },
  xperimentor: {
    title: "Xperimentor",
    image: "/src/assets/case-xpert.jpg",
    overview: `
      Xperimentor is a SaaS-based tool that has transformed traditional classrooms
      into engaging experiential learning hubs. It combines hands-on learning with
      curriculum-based content, assessments, and training to provide a holistic
      learning experience.
    `,
    implementation: [
      "Industry: Edtech",
      "Audience Type: Teachers & Students from Class 6–10",
      "Userbase: 10,000 Users",
      "Location: Bengaluru, India",
      "Technical Team Size: 10 Members",
      "Technology: NextJS, Python Django, React Native",
    ],
    businessProblem: `
      Schools needed a responsive web-based platform to effectively manage curriculum content,
      training, assessments, and reports for both teachers and students.
    `,
    modernization: [
      "Provided scalability, maintainability, and security",
      "Improved student engagement with interactive tools",
      "Enabled curriculum alignment with digital content and assessments",
      "Improved reporting and analytics for teachers",
    ],
    results: [
      "Modern web-based interactive learning portal",
      "Access to simulations, interactive videos, and assessments",
      "Scalable architecture supporting thousands of students",
      "Improved teaching efficiency and learning outcomes",
    ],
  },
};

const CaseStudyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const caseStudyKeys = Object.keys(caseStudies);
  const currentIndex = caseStudyKeys.indexOf(id || "");
  const caseStudy = id ? caseStudies[id] : undefined;

  if (!caseStudy) {
    return <div className="p-12 text-center text-red-600">Case study not found.</div>;
  }

  const prevId = currentIndex > 0 ? caseStudyKeys[currentIndex - 1] : null;
  const nextId =
    currentIndex < caseStudyKeys.length - 1
      ? caseStudyKeys[currentIndex + 1]
      : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center text-white">
        <img
          src={caseStudy.image}
          alt={caseStudy.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl font-extrabold mb-4">{caseStudy.title}</h1>
          <p className="max-w-3xl mx-auto text-lg opacity-90">{caseStudy.overview}</p>
        </div>
      </section>

      {/* Content */}
      <main className="container mx-auto px-6 lg:px-16 py-16 space-y-16">
        {/* Implementation */}
        <section className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">🚀 Implementation</h2>
          <ul className="space-y-3">
            {caseStudy.implementation.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">✔</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Business Problem */}
        <section className="bg-gray-100 p-8 rounded-xl shadow-inner">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">⚠ Business Problem</h2>
          <p className="text-gray-700 leading-relaxed">{caseStudy.businessProblem}</p>
        </section>

        {/* Modernization */}
        <section className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">💡 Legacy Software Modernization</h2>
          <ul className="space-y-3">
            {caseStudy.modernization.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-blue-600 mt-1">⚡</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Results */}
        <section className="bg-gray-100 p-8 rounded-xl shadow-inner">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">🏆 The End Results</h2>
          <ul className="space-y-3">
            {caseStudy.results.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-green-600 mt-1">✔</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Prev/Next Navigation */}
        <div className="flex justify-between items-center pt-8 border-t">
          {prevId && (
            <Link to={`/case-studies/${prevId}`}>
              <button className="px-6 py-3 rounded-lg bg-gray-800 text-white hover:bg-gray-900 transition">
                ← {caseStudies[prevId].title}
              </button>
            </Link>
          )}
          {nextId && (
            <Link to={`/case-studies/${nextId}`}>
              <button className="ml-auto px-6 py-3 rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition">
                {caseStudies[nextId].title} →
              </button>
            </Link>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudyDetail;
