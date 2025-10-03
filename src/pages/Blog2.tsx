import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Blog2 = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <article>
          <img
            src="/images/blog-database.png"
            alt="Query Optimization"
            className="w-full h-80 object-cover rounded-lg mb-8"
          />
          <h1 className="text-4xl font-bold mb-6">
            Mastering Query Optimization: An In-Depth Guide
          </h1>
          <p className="mb-6 text-muted-foreground">
            Query optimization ensures SQL queries run efficiently and your
            applications perform their best. Let’s explore key strategies and
            techniques.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">
            Key Elements of Execution Plan
          </h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Seq Scan</li>
            <li>Index Scan</li>
            <li>Nested Loop Join</li>
            <li>Hash Join</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">
            Techniques for Query Optimization
          </h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Use Indexes Wisely</li>
            <li>Avoid SELECT *</li>
            <li>Use Joins Efficiently</li>
            <li>Optimize Subqueries</li>
            <li>Limit Returned Rows</li>
            <li>Analyze and Tune Slow Queries</li>
            <li>Partition Large Tables</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">Conclusion</h2>
          <p className="mb-6">
            By understanding execution plans and applying optimization techniques,
            you can ensure your SQL queries are efficient and scalable.
          </p>
        </article>

        {/* Prev / Next buttons */}
        <div className="flex justify-between mt-12">
  <Link to="/blog/azure-app-services">
    <Button variant="ghost">← A Guide to Azure App Services</Button>
  </Link>
  <Link to="/blog/php-modern-world">
    <Button variant="ghost">PHP in Modern World →</Button>
  </Link>
</div>

      </main>
      <Footer />
    </div>
  );
};

export default Blog2;
