import { FaGithub, FaLinkedin } from "react-icons/fa";

const navLinks = ["About", "Projects", "Skills", "Contact"];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-base border-t border-base py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <a href="#" className="text-xl font-bold text-primary">
          Ronit<span className="text-indigo-500">.</span>
        </a>

        {/* Nav Links */}
        <ul className="flex gap-6">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-sm text-muted hover:text-indigo-500 transition-colors"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Social Icons */}
        <div className="flex gap-3">
          <a
            href="https://github.com/MaharjanRONIT"
            target="_blank"
            rel="noreferrer"
            className="w-8 h-8 rounded-lg bg-surface border border-base flex items-center justify-center text-secondary hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-200"
          >
            <FaGithub size={16} />
          </a>

          <a
            href="https://www.linkedin.com/in/ronitmaharjannp/"
            target="_blank"
            rel="noreferrer"
            className="w-8 h-8 rounded-lg bg-surface border border-base flex items-center justify-center text-secondary hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200"
          >
            <FaLinkedin size={16} />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-muted">
          © {year} Ronit. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
