// src/components/Footer.tsx
import { FC } from "react";
import { Globe, Twitter, Instagram, Linkedin, Github } from "lucide-react"; // npm install lucide-react

const Footer: FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* top part */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1 */}
        <div>
          <h3 className="text-xl font-semibold mb-3">About Us</h3>
          <p className="text-sm">
            Enter a YouTube link and watch it stream across 50 windows on one page — effortless, fast and powerful.
          </p>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="https://mohd-hanzala.netlify.app/" className="hover:text-white"><Globe size={20} /></a>
            <a href="https://github.com/Mohd-Hanzala01" className="hover:text-white"><Github size={20} /></a>
            <a href="https://www.instagram.com/mohd.hanzala01/" className="hover:text-white"><Instagram size={20} /></a>
            <a href="www.linkedin.com/in/mohd-hanzala-116886212" className="hover:text-white"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>

      {/* bottom part */}
      <div className="border-t border-gray-700 py-4 text-center text-sm">
        © {new Date().getFullYear()} Youtube Video Multiplier. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
