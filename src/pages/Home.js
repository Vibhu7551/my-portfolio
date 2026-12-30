import React, { useState } from "react";
import { Link } from "react-router-dom";

const highlights = ["Python", "Selenium", "PyTest", "API Testing", "Manual Testing", "Page Object Model"];

const projects = [
  {
    title: "Selenium PyTest QA Framework",
    category: "QA Automation",
    description:
      "Python-powered automated UI testing framework with Selenium and PyTest, built on the Page Object Model to cover login, cart and checkout flows. This is my flagship QA project: reusable page objects, clear test structure and regression-ready checks.",
    tech: "Python - Selenium - PyTest - Page Object Model",
    link: "https://github.com/Vibhu7551/selenium-pytest-qa-framework",
  },
  {
    title: "Flappy Bird",
    category: "Python",
    description:
      "A Python Flappy Bird game that sharpened my logic, debugging and exploratory-testing mindset - thinking through edge cases, timing, collisions and user experience, the same curiosity I bring to QA.",
    tech: "Python - Pygame - Exploratory Testing Mindset",
    link: "https://github.com/Vibhu7551/Flappy-Bird",
  },
];

const filters = ["All", "QA Automation", "Python"];

const Home = () => {
  const [filter, setFilter] = useState("All");
  const [copied, setCopied] = useState(false);
  const visible = projects.filter((p) => filter === "All" || p.category === filter);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText("vibhu7551@gmail.com"); setCopied(true); } catch (e) { setCopied(false); }
  };
  return (
    <div className="w-full">
      <section className="pt-24 min-h-[90vh] flex flex-col items-center justify-center text-center bg-gradient-to-br from-emerald-100 via-sky-100 to-violet-200 px-6">
        <div className="max-w-4xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Hi, I&apos;m <span className="text-emerald-700">Vibhu N</span><br />Python QA Tester
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-6">
            I build quality in with Python: Selenium and PyTest automation, API testing and sharp manual testing. As a 2025 fresher, I bring modern QA habits - clear test cases, careful defect reports, Page Object Model design and automated checks that catch regressions before users do.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {highlights.map((skill) => (
              <span key={skill} className="rounded-full bg-gray-900 px-4 py-1.5 text-sm font-semibold text-white transition hover:scale-110 hover:bg-emerald-700 cursor-default">{skill}</span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#projects" className="px-8 py-4 bg-emerald-600 text-white rounded-full font-semibold shadow-lg transition hover:-translate-y-1 hover:bg-emerald-500">Explore My Work</a>
            <Link to="/resume" className="px-8 py-4 border border-gray-400 text-gray-700 rounded-full font-semibold transition hover:-translate-y-1 hover:bg-gray-900 hover:text-white">Resume</Link>
            <button onClick={copyEmail} className="px-8 py-4 border border-emerald-600 text-emerald-700 rounded-full font-semibold transition hover:-translate-y-1 hover:bg-emerald-600 hover:text-white">{copied ? "Email copied" : "Copy my email"}</button>
          </div>
        </div>
      </section>
      <section id="projects" className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-3">Projects</h2>
          <p className="text-center text-gray-600 mb-8">Two focused projects, straight from GitHub - QA automation first.</p>
          <div className="flex justify-center gap-3 mb-10">
            {filters.map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={filter === f ? "px-5 py-2 rounded-full bg-emerald-600 text-white font-semibold transition hover:scale-105" : "px-5 py-2 rounded-full bg-gray-100 text-gray-700 font-semibold transition hover:scale-105 hover:bg-emerald-100"}>{f}</button>
            ))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {visible.map((project) => (
              <article key={project.title} className="rounded-3xl shadow-md p-6 bg-gradient-to-br from-gray-50 to-emerald-50 transition duration-300 hover:shadow-2xl hover:-translate-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-700 mb-2">{project.category}</p>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-700 mb-3">{project.description}</p>
                <p className="text-sm font-semibold text-emerald-700 mb-4">{project.tech}</p>
                <a href={project.link} target="_blank" rel="noreferrer" className="font-semibold text-emerald-700 hover:underline">View on GitHub</a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
