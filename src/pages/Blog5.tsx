import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Blog5 = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <article>
          <img
            src="/images/blog-wordpress.jpg"
            alt="WordPress Website"
            className="w-full h-80 object-cover rounded-lg mb-8"
          />
          <h1 className="text-4xl font-bold mb-6">WordPress Website</h1>
          <p className="mb-6 text-muted-foreground">
            Creating a website on WordPress is an excellent way to establish an
            online presence. WordPress offers themes and plugins that let you
            build professional websites quickly.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">
            Step 1: Choose a Domain and Hosting
          </h2>
          <p className="mb-6">
            Your domain is your website’s address. Hosting providers store your
            files and make them accessible online.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">
            Step 2: Install WordPress
          </h2>
          <p className="mb-6">
            Most hosting providers offer one-click WordPress installation.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">
            Step 3: Choose and Install a Theme
          </h2>
          <p className="mb-6">
            WordPress themes control the design and layout of your site. You can
            browse thousands of free and premium themes.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">Step 4: Customize Your Theme</h2>
          <p className="mb-6">
            Use the WordPress Customizer to modify colors, typography, and
            layouts to match your brand.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">Conclusion</h2>
          <p className="mb-6">
            By following these steps, you can create a customized website that
            meets your needs and engages your audience.
          </p>
        </article>

        {/* Prev / Next navigation */}
   <div className="flex justify-between mt-12">
  <Link to="/blog/reactjs-hook">
    <Button variant="ghost">← Contact Hook in ReactJS</Button>
  </Link>
  <Link to="/blog/future-of-reactjs">
    <Button variant="ghost">The Future of ReactJS →</Button>
  </Link>
</div>


      </main>
      <Footer />
    </div>
  );
};

export default Blog5;
