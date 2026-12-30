import React from "react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "Selenium PyTest QA Framework",
    description:
      "Automated UI testing framework built with Selenium and PyTest using the Page Object Model, covering login, cart and checkout flows.",
    tech: "Selenium - PyTest - Python - Page Object Model",
    link: "https://github.com/Vibhu7551/selenium-pytest-qa-framework",
    external: true,
  },
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce project with product browsing and cart functionality, built with React, Node.js, Express and MongoDB.",
    tech: "React - Node.js - Express - MongoDB",
    link: "/projects/ecommerce",
  },
  {
    title: "Flappy Bird Game",
    description: "A Python and Pygame game project.",
    tech: "Python - Pygame",
    link: "/projects/flappy-bird",
  },
  {
    title: "Tamil OCR and Palm Leaf Character Recognition",
    description: "AI-driven project exploring Tamil OCR and palm leaf character recognition.",
    tech: "Python - Machine Learning",
    link: "/projects/tamilocr",
  },
];

const Home = () => (
  <div className="w-full">
    <section id="hero" className="pt-24 min-h-[90vh] flex flex-col items-center justify-center text-center bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 px-6">
      <div className="max-w-4xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-800 leading-tight mb-6">
          Hi, I&apos;m <span className="text-indigo-700">Vibhu N</span>
          <br />
          Entry-Level QA Tester
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-6">
          I am a 2025 fresher focused on software quality, with hands-on practice in manual testing, API testing and test automation using Selenium with PyTest. I write clear test cases, report defects carefully and build automated checks that help catch regressions early.
        </p>
        <p className="text-sm sm:text-md md:text-lg text-gray-600 mb-8">
          Skilled in <span className="font-semibold">Manual Testing, API Testing, Selenium, PyTest and Python</span>, with a development background in React, Node.js and JavaScript.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="#projects" className="px-6 sm:px-8 py-3 sm:py-4 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-500 transition">View My Work</a>
          <Link to="/about" className="px-6 sm:px-8 py-3 sm:py-4 border border-indigo-600 text-indigo-600 rounded-lg font-semibold hover:bg-indigo-600 hover:text-white transition">About Me</Link>
          <Link to="/resume" className="px-6 sm:px-8 py-3 sm:py-4 border border-gray-400 text-gray-700 rounded-lg font-semibold hover:bg-gray-700 hover:text-white transition">Resume</Link>
        </div>
      </div>
    </section>
    <section id="projects" className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 text-center mb-10">Projects</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="rounded-2xl shadow-md p-6 bg-gray-50">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
              <p className="text-gray-700 mb-3">{project.description}</p>
              <p className="text-sm font-semibold text-indigo-700 mb-4">{project.tech}</p>
              {project.external ? (
                <a href={project.link} target="_blank" rel="noreferrer" className="font-semibold text-indigo-600 hover:underline">View on GitHub</a>
              ) : (
                <Link to={project.link} className="font-semibold text-indigo-600 hover:underline">View project</Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Home;
