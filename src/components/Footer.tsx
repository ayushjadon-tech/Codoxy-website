import { Link } from "react-router-dom";
import codoxy_logo from "@/assets/codoxy-logo.png";
import { FaPhoneAlt, FaEnvelope, FaLinkedin, FaInstagram } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-[#ECECEC] text-gray-900 pt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <img 
                src={codoxy_logo} 
                alt="Codoxy Solutions" 
                className="h-14 w-auto object-contain"
              />
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center space-x-2">
                <FaPhoneAlt className="text-primary" />
                <span>+91 9109034529</span>
              </li>
              <li className="flex items-center space-x-2">
                <FaEnvelope className="text-primary" />
                <span>info@codoxysolutions.com</span>
              </li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Useful Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About</Link></li>
              <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
              <li><Link to="/team" className="hover:text-primary transition-colors">Team</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link to="/career" className="hover:text-primary transition-colors">Career</Link></li>
            </ul>
          </div>

          {/* Recent Posts */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Recent Posts</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <img src="/images/post1.png" alt="Azure App Services" className="w-16 h-12 object-cover" />
                <Link to="/blog/azure-app-services" className="hover:text-primary transition-colors">
                  A Guide to Azure App Services
                </Link>
              </li>
              <li className="flex items-center space-x-3">
                <img src="/images/post2.png" alt="Query Optimization" className="w-16 h-12 object-cover" />
                <Link to="/blog/query-optimization" className="hover:text-primary transition-colors">
                  Mastering Query Optimization: An In-Depth Guide
                </Link>
              </li>
              <li className="flex items-center space-x-3">
                <img src="/images/post3.jpg" alt="PHP in Modern World" className="w-16 h-12 object-cover" />
                <Link to="/blog/php-modern-world" className="hover:text-primary transition-colors">
                  PHP in Modern World
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-400 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-600">
            ©2024 Codoxy IT Solutions & Consultancy Private Limited | All rights reserved
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="https://www.linkedin.com/company/codoxy-solutions/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className="text-primary text-xl hover:opacity-80" />
            </a>
            <a href="https://www.instagram.com/teamcodoxy/" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="text-primary text-xl hover:opacity-80" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
