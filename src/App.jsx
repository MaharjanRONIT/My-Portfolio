import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import PageWrapper from "./components/PageWrapper";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  const [dark, setDark] = useState(false);

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  // Apply dark class directly on document root instead
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <div className="bg-base min-h-screen transition-colors duration-500">
      <Navbar />
      <ScrollToTop />

      {/* Dark mode toggle */}
      <button
        onClick={() => setDark(!dark)}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-gray-900 dark:bg-amber-500 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200"
      >
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <main className="pt-20">
        <Hero />
        <PageWrapper>
          <Projects />
        </PageWrapper>
        <PageWrapper>
          <Skills />
        </PageWrapper>
        <PageWrapper>
          <Contact />
        </PageWrapper>
      </main>

      <PageWrapper>
        <Footer />
      </PageWrapper>
    </div>
  );
}

export default App;
