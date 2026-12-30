import React, { useState } from "react";

const sections = [
  { title: "Profile", body: "Python-first, entry-level QA tester and 2025 fresher focused on Selenium and PyTest automation, API testing and structured manual testing. I write clear test cases, report defects carefully and build Page Object Model automation that catches regressions early." },
  { title: "Core Skills", body: "Python, Selenium, PyTest, API Testing, Manual Testing, Page Object Model, Test Case Design, Defect Reporting. Supporting web knowledge: React, Node.js, JavaScript and HTML." },
  { title: "Projects", body: "Selenium PyTest QA Framework - Python automation with the Page Object Model covering login, cart and checkout flows (github.com/Vibhu7551/selenium-pytest-qa-framework). Flappy Bird - Python game that strengthened logic, debugging and exploratory-testing thinking (github.com/Vibhu7551/Flappy-Bird)." },
  { title: "What I Bring", body: "A fresher's energy with modern QA habits: coverage thinking, edge-case curiosity, reproducible bug reports and fast, honest feedback for the team." },
];

const Resume = () => {
  const [open, setOpen] = useState(0);
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-sky-100 to-violet-200 py-16 px-4">
      <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur-md shadow-xl rounded-3xl p-6 sm:p-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">Vibhu N</h1>
          <p className="text-lg text-emerald-700 font-semibold mt-2">Python QA Tester - Selenium, PyTest, API Testing</p>
          <p className="text-gray-600 mt-1">Entry-level QA tester | 2025 fresher | vibhu7551@gmail.com</p>
          <a href={`${process.env.PUBLIC_URL}/Vibhu_N_QA_Automation_Resume.pdf`} download="Vibhu_N_QA_Automation_Resume.pdf" className="mt-6 inline-block px-8 py-3 bg-emerald-600 text-white rounded-full font-semibold shadow-lg transition hover:-translate-y-1 hover:bg-emerald-500">Download QA Resume</a>
        </div>
        {sections.map((section, index) => (
          <div key={section.title} className="mb-4 rounded-2xl bg-white shadow transition hover:shadow-lg">
            <button onClick={() => setOpen(open === index ? -1 : index)} className="w-full flex justify-between items-center px-6 py-4 text-left text-xl font-bold text-gray-900">
              {section.title}<span>{open === index ? "-" : "+"}</span>
            </button>
            {open === index && <p className="px-6 pb-6 text-gray-700 leading-relaxed">{section.body}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resume;
