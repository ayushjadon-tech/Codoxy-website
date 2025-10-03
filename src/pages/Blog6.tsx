import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Blog6 = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <article>
          <img
            src="/images/blog-react-future.jpg"
            alt="Future of ReactJS"
            className="w-full h-80 object-cover rounded-lg mb-8"
          />
          <h1 className="text-4xl font-bold mb-6">The Future of ReactJS</h1>
          <p className="mb-6 text-muted-foreground">
            ReactJS has been a dominant force since 2013. But what does the
            future hold for React? Let’s explore the trends and predictions.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">
            Key Future Directions
          </h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Continued Popularity and Community Growth</li>
            <li>Concurrent Mode and Server Components</li>
            <li>Integration with Modern Technologies</li>
            <li>Improved Developer Experience</li>
            <li>Enhanced Performance and Optimization</li>
            <li>Ecosystem Expansion</li>
            <li>Focus on Accessibility and Inclusivity</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">Conclusion</h2>
          <p className="mb-6">
            The future of ReactJS looks bright. With strong community support,
            innovation, and adaptability, React will continue to be a leading UI
            library for years to come.
          </p>
        </article>

        {/* Prev button only */}
      <div className="flex justify-between mt-12">
  <Link to="/blog/wordpress-website">
    <Button variant="ghost">← WordPress Website</Button>
  </Link>
  <Link to="/blog">
    <Button variant="ghost">Back to All Blogs</Button>
  </Link>
</div>


      </main>
      <Footer />
    </div>
  );
};

export default Blog6;
