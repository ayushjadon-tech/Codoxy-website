import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Blog3 = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <article>
          <img
            src="/images/blog-php.jpg"
            alt="PHP in Modern World"
            className="w-full h-80 object-cover rounded-lg mb-8"
          />
          <h1 className="text-4xl font-bold mb-6">PHP in Modern World</h1>
          <p className="mb-6 text-muted-foreground">
            PHP, once the dominant server-side scripting language, has faced its
            fair share of criticism over the years. However, it remains a cornerstone
            of web development, powering a significant portion of the internet.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">
            The Enduring Popularity of PHP
          </h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>
              <strong>Simplicity:</strong> PHP is easy to learn and use, making it accessible for beginners.
            </li>
            <li>
              <strong>Wide Adoption:</strong> Major platforms like WordPress, Joomla, and Drupal are built on PHP.
            </li>
            <li>
              <strong>Cost-Effective:</strong> Open-source with a huge repository of free tools.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">
            Modern PHP: Improvements and Advancements
          </h2>
          <p className="mb-6">
            Modern PHP (from version 7 onwards) brought substantial improvements:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Performance: Almost twice as fast as its predecessors.</li>
            <li>JIT Compilation: Just-in-time compilation for speed boosts.</li>
            <li>Better Error Handling with throwable exceptions.</li>
            <li>Type Declarations for better code quality.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">
            PHP in Full-Stack Development
          </h2>
          <p className="mb-6">
            PHP is now used in APIs, microservices, Docker, and modern DevOps
            workflows, making it still relevant in today’s web ecosystem.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">Conclusion</h2>
          <p className="mb-6">
            PHP has proven its resilience and adaptability. With continuous
            improvements and strong community support, it remains a relevant and
            powerful choice for modern web development.
          </p>
        </article>

        {/* Prev / Next navigation */}
        <div className="flex justify-between mt-12">
  <Link to="/blog/query-optimization">
    <Button variant="ghost">← Mastering Query Optimization</Button>
  </Link>
  <Link to="/blog/reactjs-hook">
    <Button variant="ghost">Contact Hook in ReactJS →</Button>
  </Link>
</div>

      </main>
      <Footer />
    </div>
  );
};

export default Blog3;
