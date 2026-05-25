import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

const roles = [
  "Frontend Developer",
  "MERN Stack Developer",
  "Quality Assurance Engineer",
];

function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = roles[currentRole];

    if (!isDeleting && displayed.length < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayed(fullText.slice(0, displayed.length + 1));
      }, 80);
      return () => clearTimeout(timeout);
    }

    if (!isDeleting && displayed.length === fullText.length) {
      const timeout = setTimeout(() => setIsDeleting(true), 1500);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayed.length > 0) {
      const timeout = setTimeout(() => {
        setDisplayed(fullText.slice(0, displayed.length - 1));
      }, 40);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayed.length === 0) {
      const timeout = setTimeout(() => {
        setIsDeleting(false);
        setCurrentRole((prev) => (prev + 1) % roles.length);
      }, 200);
      return () => clearTimeout(timeout);
    }
  }, [displayed, isDeleting, currentRole]);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden bg-base">
      {/* Background blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500 rounded-full blur-3xl opacity-40 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-30 animate-pulse" />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl w-full flex flex-col md:flex-row items-center justify-between gap-12">
        {/* ===== Left — Text Content ===== */}
        <motion.div
          className="flex-1 space-y-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2flex gap-2 px-6 py-3 border border-indigo-300 text-indigo-500 text-sm font-semibold rounded-full hover:bg-indigo-500 hover:text-white transition-all duration-200">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Available for work
          </div>

          {/* Name */}
          <h1 className="text-indigo-500 md:text-6xl font-bold text-primary leading-tight">
            Hi, I'm <br />
            <span className="text-indigo-500">Ronit</span>
          </h1>

          {/* Typing animation */}
          <div className=" text-indigo-500 text-xl md:text-2xl text-secondary font-medium h-8">
            {displayed}
            <span className="inline-block w-0.5 h-6 bg-indigo-400 ml-1 animate-pulse" />
          </div>

          {/* Bio */}
          <p className="text-secondary text-sm leading-relaxed max-w-md">
            I build clean, fast web experiences and love connecting hardware to
            software. Based in Kathmandu, Nepal.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 border border-indigo-300 text-indigo-500 text-sm font-semibold rounded-full hover:bg-indigo-500 hover:text-white transition-all duration-200"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 border border-indigo-300 text-indigo-500 text-sm font-semibold rounded-full hover:bg-indigo-500 hover:text-white transition-all duration-200"
            >
              Contact Me
            </a>

            {/* Resume download */}
            <a
              href="/resume.pdf"
              download="Ronit_Maharjan_CV.pdf"
              className="flex items-center gap-2 px-6 py-3 border border-indigo-300 text-indigo-500 text-sm font-semibold rounded-full hover:bg-indigo-500 hover:text-white transition-all duration-200"
            >
              <span>Download CV</span>
              <span className="text-base"></span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 pt-2">
            <a
              href="https://github.com/MaharjanRONIT"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-indigo-500 text-muted hover:text-primary transition-colors duration-200 group"
            >
              <FaGithub
                size={20}
                className="group-hover:scale-110 transition-transform"
              />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/ronitmaharjannp/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-indigo-500 text-muted hover:text-blue-500 transition-colors duration-200 group"
            >
              <FaLinkedin
                size={20}
                className="group-hover:scale-110 transition-transform"
              />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* ===== Right — Avatar ===== */}
        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full bg-indigo-400 blur-2xl opacity-20 scale-110" />

            {/* Spinning dashed ring */}
            <div
              className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-200 animate-spin"
              style={{ animationDuration: "10s" }}
            />

            {/* Photo */}
            <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-indigo-50 to-purple-50 border-4 border-white shadow-2xl overflow-hidden">
              <img
                src="/user.png"
                alt="Ronit Maharjan"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-3 -right-3 bg-card border border-base shadow-lg rounded-2xl px-3 py-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-primary">
                Open to work
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
