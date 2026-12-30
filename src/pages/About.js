import React, { useState } from "react";

const skills = [
  { name: "Python", detail: "My major language - the engine behind my automation, scripting and problem-solving." },
  { name: "Selenium", detail: "Browser automation for real user journeys like login, cart and checkout." },
  { name: "PyTest", detail: "Structured, readable test suites with fixtures and clear reporting." },
  { name: "API Testing", detail: "Checking endpoints, status codes and payloads beyond the UI." },
  { name: "Manual Testing", detail: "Exploratory testing, test cases and careful defect reporting." },
  { name: "Page Object Model", detail: "Maintainable automation design that keeps tests clean as apps grow." },
  { name: "Test Case Design", detail: "Coverage thinking: happy paths, edge cases and negative scenarios." },
  { name: "Defect Reporting", detail: "Clear, reproducible bug reports developers can act on fast." },
];

function About() {
  const [active, setActive] = useState(skills[0]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-100 via-sky-100 to-violet-200 py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto bg-white/60 backdrop-blur-md shadow-xl p-6 sm:p-10 text-center rounded-3xl">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">About Me</h1>
        <p className="text-base sm:text-lg text-gray-800 leading-relaxed mb-10">
          Hi, I&apos;m <span className="font-semibold text-emerald-700">Vibhu N</span> - a Python-first, entry-level QA tester and 2025 fresher. Python is my major language and the engine behind my testing work: Selenium and PyTest automation, API testing and structured manual testing. I focus on clean test design, Page Object Model patterns, clear defect reports and fast feedback that helps teams ship with confidence.
        </p>
        <section className="py-8 px-2 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Tech Stack</h2>
          <p className="text-gray-600 mb-8">Tap a skill to see how I use it. Python leads the stack.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {skills.map((skill) => (
              <button key={skill.name} onClick={() => setActive(skill)} className={active.name === skill.name ? "rounded-2xl p-4 bg-emerald-600 text-white font-bold shadow-lg transition hover:scale-105" : "rounded-2xl p-4 bg-white text-gray-700 font-semibold shadow-md transition hover:scale-105 hover:bg-emerald-50"}>{skill.name}</button>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-gray-900 text-white p-6 transition">
            <h3 className="text-xl font-bold mb-2">{active.name}</h3><p>{active.detail}</p>
          </div>
        </section>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">My Journey</h2>
        <p className="text-base sm:text-lg text-gray-800 leading-relaxed">
          Python has been at the centre of my work from the start, including my <a href="https://github.com/Vibhu7551/Flappy-Bird" target="_blank" rel="noreferrer" className="font-semibold text-emerald-700 hover:underline">Flappy Bird</a> game. I have channelled that Python strength into quality engineering, building a <a href="https://github.com/Vibhu7551/selenium-pytest-qa-framework" target="_blank" rel="noreferrer" className="font-semibold text-emerald-700 hover:underline">Selenium PyTest QA framework</a> using the Page Object Model to automate login, cart and checkout flows. As a fresher, I am looking for an entry-level QA role where I can bring Python automation, API testing and careful manual testing to a modern product team.
        </p>
      </div>
    </div>
  );
}

export default About;
