import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User } from "lucide-react";
import { Link } from "react-router-dom";

// ✅ images
import azureImg from "@/assets/blog-azure.png";
import databaseImg from "@/assets/blog-database.png";
import phpImg from "@/assets/blog-php.jpg";
import hookimage from "@/assets/blog-hook.jpg";
import wordpressimage from "@/assets/blog-wordpress.jpg";
import reactfutureimage from "@/assets/blog-react-future.jpg";

// ✅ Blog posts
const blogPosts = [
  {
    id: 1,
    title: "A Guide to Azure App Services",
    excerpt: "...",
    author: "Sarah Johnson",
    date: "March 15, 2024",
    readTime: "5 min read",
    category: "Technology",
    image: azureImg,
    link: "/blog/azure-app-services",
  },
  {
    id: 2,
    title: "Mastering Query Optimization: An In-Depth Guide",
    excerpt: "...",
    author: "Mike Chen",
    date: "March 12, 2024",
    readTime: "8 min read",
    category: "Development",
    image: databaseImg,
    link: "/blog/query-optimization",
  },
  {
    id: 3,
    title: "PHP in Modern World",
    excerpt: "...",
    author: "David Wilson",
    date: "March 10, 2024",
    readTime: "6 min read",
    category: "Technology",
    image: phpImg,
    link: "/blog/php-modern-world",
  },
  {
    id: 4,
    title: "Contact Hook in ReactJS",
    excerpt: "...",
    author: "Lisa Davis",
    date: "March 8, 2024",
    readTime: "7 min read",
    category: "Development",
    image: hookimage,
    link: "/blog/reactjs-hook",
  },
  {
    id: 5,
    title: "WordPress Website",
    excerpt: "...",
    author: "Emma Thompson",
    date: "March 5, 2024",
    readTime: "9 min read",
    category: "Web Design",
    image: wordpressimage,
    link: "/blog/wordpress-website",
  },
  {
    id: 6,
    title: "Future of ReactJS",
    excerpt: "...",
    author: "John Smith",
    date: "March 3, 2024",
    readTime: "10 min read",
    category: "Development",
    image: reactfutureimage,
    link: "/blog/future-of-reactjs",
  },
];

// ✅ Recent posts sidebar
const recentPosts = [
  {
    id: 1,
    title: "A Guide to Azure App Services",
    date: "March 15, 2024",
    image: azureImg,
    link: "/blog/azure-app-services",
  },
  {
    id: 2,
    title: "Mastering Query Optimization: An In-Depth Guide",
    date: "March 12, 2024",
    image: databaseImg,
    link: "/blog/query-optimization",
  },
  {
    id: 3,
    title: "PHP in Modern World",
    date: "March 10, 2024",
    image: phpImg,
    link: "/blog/php-modern-world",
  },
  {
    id: 4,
    title: "Contact Hook in ReactJS",
    date: "March 8, 2024",
    image: hookimage,
    link: "/blog/reactjs-hook",
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="hero-gradient py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Our Blog
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Insights, tips, and industry knowledge from our team of experts
              </p>
            </div>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-12">
              {/* Main Content */}
              <div className="flex-1">
                <div className="space-y-12">
                  {blogPosts.map((post) => (
                    <article
                      key={post.id}
                      className="bg-card rounded-lg overflow-hidden border border-border/50 hover:shadow-elegant transition-smooth"
                    >
                      <div className="aspect-video w-full overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center space-x-2 mb-3">
                          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">
                            {post.category}
                          </span>
                          <span className="text-muted-foreground text-sm">•</span>
                          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            <span>{post.date}</span>
                          </div>
                        </div>
                        <h2 className="text-2xl font-bold mb-3 hover:text-primary transition-colors">
                          <Link to={post.link} className="block">
                            {post.title}
                          </Link>
                        </h2>
                        <p className="text-muted-foreground mb-4 leading-relaxed">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <User className="w-4 h-4" />
                              <span>{post.author}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{post.readTime}</span>
                            </div>
                          </div>
                          <Link to={post.link}>
                            <Button
                              variant="link"
                              className="text-primary hover:text-primary/80 p-0 h-auto font-medium"
                            >
                              Continue reading →
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:w-80">
                <div className="sticky top-8 space-y-6">
                  <Card className="border-border/50">
                    <CardHeader>
                      <CardTitle className="text-xl">Recent Posts</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {recentPosts.map((post) => (
                        <Link
                          key={post.id}
                          to={post.link}
                          className="flex space-x-3 group cursor-pointer"
                        >
                          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                            <img
                              src={post.image}
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors mb-1">
                              {post.title}
                            </h4>
                            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                              <Calendar className="w-3 h-3" />
                              <span>{post.date}</span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
