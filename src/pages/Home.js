import React from "react";
import { Link } from "react-router-dom";

const highlights = ["Python", "Selenium", "PyTest", "API Testing", "Manual Testing", "Page Object Model"];

const projects = [
  {
    title: "Selenium PyTest QA Framework",
    description:
      "Python-powered automated UI testing framework with Selenium and PyTest, built on the Page Object Model to cover login, cart and checkout flows.",
    tech: "Python - Selenium - PyTest - Page Object Model",
    link: "https://github.com/Vibhu7551/selenium-pytest-qa-framework",
    external: true,
  },
  {
    title: "Tamil OCR and Palm Leaf Character Recognition",
    description: "Python and machine-learning project exploring Tamil OCR and palm leaf character recognition.",
    tech: "Python - Machine Learning",
    link: "/projects/tamilocr",
  },
  {
    title: "Flappy Bird Game",
    description: "A Python and Pygame game project.",
    tech: "Python - Pygame",
    link: "/projects/flappy-bird",
  },
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce project with product browsing and cart functionality, built with React, Node.js, Express and MongoDB.",
    tech: "React - Node.js - Express - MongoDB",
    link: "/projects/ecommerce",
  },
];

const Home = () => (
  <div className="w-full">
    <section id="hero" className="pt-24 min-h-[90vh] flex flex-col items-center justify-center text-center bg-gradient-to-br from-emerald-100 via-sky-100 to-violet-200 px-6">
      <div className="max-w-4xl">
        <p className="inline-block rounded-full bg-white/70 px-4 py-1 text-sm font-semibold text-emerald-700 shadow-sm mb-6">
          Python-first QA | Automation-ready | 2025 fresher
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
          Hi, I&apos;m <span className="text-emerald-700">Vibhu N</span>
          <br />
          Python QA Tester
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-6">
          I build quality in with Python: Selenium and PyTest automation, API testing and sharp manual testing. As a 2025 fresher, I bring modern QA habits - clear test cases, careful defect reports, Page Object Model design and automated checks that catch regressions before users do.
        </p>
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {highlights.map((skill) => (
            <span key={skill} className="rounded-full bg-gray-900 px-4 py-1.5 text-sm font-semibold text-white">
              {skill}
            </span>
          ))}
        </div>
        <p className="text-sm sm:text-md md:text-lg text-gray-600 mb-8">
          Python is my main language, backed by a web background in React, Node.js and JavaScript.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="#projects" className="px-6 sm:px-8 py-3 sm:py-4 bg-emerald-600 text-white rounded-full font-semibold shadow-lg hover:bg-emerald-500 transition">Explore My Work</a>
          <Link to="/about" className="px-6 sm:px-8 py-3 sm:py-4 border border-emerald-600 text-emerald-700 rounded-full font-semibold hover:bg-emerald-600 hover:text-white transition">About Me</Link>
          <Link to="/resume" className="px-6 sm:px-8 py-3 sm:py-4 border border-gray-400 text-gray-700 rounded-full font-semibold hover:bg-gray-900 hover:text-white transition">Resume</Link>
        </div>
      </div>
    </section>
    <section id="projects" className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-3">Featured Projects</h2>
        <p className="text-center text-gray-600 mb-10">Python-led testing and development projects, from automation frameworks to AI experiments.</p>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="rounded-3xl shadow-md p-6 bg-gradient-to-br from-gray-50 to-emerald-50 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
              <p className="text-gray-700 mb-3">{project.description}</p>
              <p className="text-sm font-semibold text-emerald-700 mb-4">{project.tech}</p>
              {project.external ? (
                <a href={project.link} target="_blank" rel="noreferrer" className="font-semibold text-emerald-700 hover:underline">View on GitHub</a>
              ) : (
                <Link to={project.link} className="font-semibold text-emerald-700 hover:underline">View project</Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Home;
