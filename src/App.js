import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Ecommerce from "./pages/Ecommerce";
import FlappyBird from "./pages/FlappyBird";
import TamilOCR from "./pages/TamilOCR";
import Resume from "./pages/Resume";

// Fade sections in as they scroll into view, on every page.
function ScrollReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("main section, main .reveal"));
    els.forEach((el) => el.classList.add("reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    const fallback = setTimeout(() => els.forEach((el) => el.classList.add("is-visible")), 2500);
    return () => { io.disconnect(); clearTimeout(fallback); };
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router basename="/my-portfolio">
      <div className="flex min-h-screen flex-col bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 dark:text-gray-100">
        <Navbar />
        <ScrollReveal />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects/ecommerce" element={<Ecommerce />} />
            <Route path="/projects/flappy-bird" element={<FlappyBird />} />
            <Route path="/projects/tamilocr" element={<TamilOCR />} />
            <Route path="/resume" element={<Resume />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
