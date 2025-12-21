import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-300 text-gray-700 py-10 px-6 mt-20">
      <div className="max-w-7xl mx-auto w-full">
        {/* Layout: stack on small, 3 columns on md+ */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-0">
          
          {/* Left: Brand */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold tracking-wide">
              Smart <span className="text-amber-500">Pocket</span>
            </h2>
          </div>

          {/* Center: Tagline / Quote */}
          <div className="flex-1 flex items-center justify-center">
            <div className="text-sm italic text-gray-500 max-w-md text-center">
            Your intelligent financial companion — track expenses, set goals,
            and gain smart insights to make your money work for you.
            </div>
          </div>

          {/* Right: Social Icons */}
          <div className="flex-1 flex items-center justify-center md:justify-end">
            <div className="flex items-center gap-5 text-2xl">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-500 transition-all duration-200"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-500 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-500 transition-all duration-200"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 mt-8" />

        {/* Copyright */}
        <div className="text-center text-sm text-gray-500 mt-6">
          © {new Date().getFullYear()} Smart Pocket. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
