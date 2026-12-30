import React from "react";

const skills = [
  "Manual Testing",
  "API Testing",
  "Selenium",
  "PyTest",
  "Python",
  "Test Case Design",
  "Defect Reporting",
  "Page Object Model",
  "React.js",
  "Node.js",
  "JavaScript",
  "HTML",
];

function About() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto backdrop-blur-md p-6 sm:p-10 text-center rounded-2xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">About Me</h1>
        <p className="text-base sm:text-lg text-gray-800 leading-relaxed mb-10">
          Hi, I&apos;m <span className="font-semibold text-indigo-700">Vibhu N</span>, an entry-level QA tester and 2025 fresher. I focus on manual testing, API testing and test automation with Selenium and PyTest. My development background helps me understand how web applications are built, while my QA practice is centred on finding defects, writing clear test cases and verifying fixes.
        </p>
        <section id="skills" className="py-10 sm:py-16 px-2 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-8">Skills</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-8">
            {skills.map((skill) => (
              <div key={skill} className="shadow-md rounded-lg p-4 sm:p-6 text-sm sm:text-lg bg-white font-semibold text-gray-700 hover:shadow-lg transition">
                {skill}
              </div>
            ))}
          </div>
        </section>
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">My Journey</h2>
        <p className="text-base sm:text-lg text-gray-800 leading-relaxed mb-10">
          I started with Python and web development projects, including an e-commerce platform, a Flappy Bird game and Tamil OCR work. Those projects are still part of this portfolio. I have since focused on quality assurance and built a Selenium PyTest QA framework using the Page Object Model to automate login, cart and checkout flows: {" "}
          <a href="https://github.com/Vibhu7551/selenium-pytest-qa-framework" target="_blank" rel="noreferrer" className="font-semibold text-indigo-700 hover:underline">view it on GitHub</a>.
          As a fresher, I am looking for an entry-level QA role where I can contribute careful manual and API testing while continuing to grow my automation skills.
        </p>
      </div>
    </div>
  );
}

export default About;
