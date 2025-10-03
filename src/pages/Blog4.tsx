import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Blog4 = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <article>
          <img
            src="/images/blog-hook.jpg"
            alt="Contact Hook in ReactJS"
            className="w-full h-80 object-cover rounded-lg mb-8"
          />
          <h1 className="text-4xl font-bold mb-6">
            Understanding the Context Hook in ReactJS
          </h1>
          <p className="mb-6 text-muted-foreground">
            ReactJS revolutionized development with its component-based
            architecture. Among its hooks, Context Hook stands out as a crucial
            tool for managing state without prop drilling.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">What is the Context Hook?</h2>
          <p className="mb-6">
            The Context Hook, introduced in React 16.8, allows you to share
            values like state or functions across the component tree without
            passing props manually.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">Creating a Context</h2>
          <pre className="bg-gray-100 p-4 rounded mb-6">
{`import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const ThemeSwitcher = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      Toggle Theme
    </button>
  );
};`}
          </pre>

          <h2 className="text-2xl font-semibold mt-10 mb-4">Benefits of the Context Hook</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Avoids Prop Drilling</li>
            <li>Improves Maintainability</li>
            <li>Encourages Reusability</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">Conclusion</h2>
          <p className="mb-6">
            Context Hook is invaluable for managing state effectively. Used
            wisely, it enhances React development and improves maintainability.
          </p>
        </article>

        {/* Prev / Next navigation */}
        <div className="flex justify-between mt-12">
  <Link to="/blog/php-modern-world">
    <Button variant="ghost">← PHP in Modern World</Button>
  </Link>
  <Link to="/blog/wordpress-website">
    <Button variant="ghost">WordPress Website →</Button>
  </Link>
</div>

      </main>
      <Footer />
    </div>
  );
};

export default Blog4;
