import React from "react";

const skills = [
  "Python",
  "Selenium",
  "PyTest",
  "API Testing",
  "Manual Testing",
  "Page Object Model",
  "Test Case Design",
  "Defect Reporting",
  "React.js",
  "Node.js",
  "JavaScript",
  "HTML",
];

function About() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-100 via-sky-100 to-violet-200 py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto bg-white/60 backdrop-blur-md shadow-xl p-6 sm:p-10 text-center rounded-3xl">
        <p className="inline-block rounded-full bg-emerald-600 px-4 py-1 text-sm font-semibold text-white mb-5">Python-first | Modern QA | 2025 fresher</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">About Me</h1>
        <p className="text-base sm:text-lg text-gray-800 leading-relaxed mb-10">
          Hi, I&apos;m <span className="font-semibold text-emerald-700">Vibhu N</span> - a Python-first, entry-level QA tester and 2025 fresher. Python is my major language and the engine behind my testing work: Selenium and PyTest automation, API testing and structured manual testing. I focus on clean test design, Page Object Model patterns, clear defect reports and fast feedback that helps teams ship with confidence.
        </p>
        <section id="skills" className="py-10 sm:py-14 px-2 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Tech Stack</h2>
          <p className="text-gray-600 mb-8">Python leads the stack, with modern QA tooling close behind.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
            {skills.map((skill, index) => (
              <div key={skill} className={index === 0 ? "shadow-lg rounded-2xl p-4 sm:p-6 text-sm sm:text-lg bg-emerald-600 font-bold text-white" : "shadow-md rounded-2xl p-4 sm:p-6 text-sm sm:text-lg bg-white font-semibold text-gray-700 hover:shadow-lg transition"}>
                {skill}
              </div>
            ))}
          </div>
        </section>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">My Journey</h2>
        <p className="text-base sm:text-lg text-gray-800 leading-relaxed mb-10">
          Python has been at the centre of my projects from the start - from a Flappy Bird game to Tamil OCR and palm leaf character recognition - alongside an e-commerce platform built with React and Node.js. Those projects remain part of this portfolio. I have now channelled that Python strength into quality engineering, building a Selenium PyTest QA framework using the Page Object Model to automate login, cart and checkout flows: {" "}
          <a href="https://github.com/Vibhu7551/selenium-pytest-qa-framework" target="_blank" rel="noreferrer" className="font-semibold text-emerald-700 hover:underline">view it on GitHub</a>.
          As a fresher, I am looking for an entry-level QA role where I can bring Python automation, API testing and careful manual testing to a modern product team.
        </p>
      </div>
    </div>
  );
}

export default About;
