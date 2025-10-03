import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Blog1 = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <article>
          <img
            src="/images/blog-azure.png"
            alt="Azure App Services"
            className="w-full h-80 object-cover rounded-lg mb-8"
          />
          <h1 className="text-4xl font-bold mb-6">A Guide to Azure App Services</h1>
          <p className="mb-6 text-muted-foreground">
            Azure App Services is a fully managed platform-as-a-service (PaaS)
            that enables developers to build, deploy, and scale web apps, mobile
            apps, and RESTful APIs. It supports multiple languages including .NET,
            Node.js, Java, PHP, and Python.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">
            Key Components of Azure App Services
          </h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Web Apps: Host web applications.</li>
            <li>API Apps: Create and host RESTful APIs.</li>
            <li>Mobile Apps: Backend services for mobile apps.</li>
            <li>Azure Functions: Event-driven serverless compute.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">
            Benefits of Using Azure App Services
          </h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Ease of Use</li>
            <li>Scalability</li>
            <li>Security with SSL/TLS</li>
            <li>Global Reach</li>
            <li>Integration with Azure services</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">
            Advanced Features
          </h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Custom Domains and SSL</li>
            <li>Deployment Slots</li>
            <li>Automated Backups</li>
            <li>DevOps Integration</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">Conclusion</h2>
          <p className="mb-6">
            Azure App Services is a powerful, flexible, and scalable platform
            that simplifies the process of deploying and managing applications in
            the cloud.
          </p>
        </article>

        {/* Next button only */}
        <div className="flex justify-end mt-12">
        <Link to="/blog/query-optimization">
  <Button variant="ghost">Mastering Query Optimization →</Button>
</Link>

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog1;
