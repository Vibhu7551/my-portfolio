import React, { useState } from "react";
import { Link } from "react-router-dom";

const highlights = ["Python", "Selenium", "PyTest", "API Testing", "Manual Testing", "Page Object Model"];

const projects = [
  {
    title: "Selenium PyTest QA Framework",
    category: "QA Automation",
    description: "Python-powered automated UI testing framework with Selenium and PyTest, built on the Page Object Model to cover login, cart and checkout flows. This is my flagship QA project: reusable page objects, clear tests and a bug-hunting mindset.",
    tech: "Python - Selenium - PyTest - Page Object Model",
    link: "https://github.com/Vibhu7551/selenium-pytest-qa-framework",
  },
  {
    title: "Flappy Bird",
    category: "Python",
    description: "A Python Flappy Bird game that sharpened my logic, debugging and exploratory-testing mindset - thinking through edge cases, timing, collisions and user experience, the same curiosity I bring to QA.",
    tech: "Python - Pygame - Exploratory Testing Mindset",
    link: "https://github.com/Vibhu7551/Flappy-Bird",
  },
];

const proof = [
  { value: "25", label: "manual test cases written" },
  { value: "GET · POST · PUT · DELETE", label: "API tests covered" },
  { value: "1", label: "Selenium + PyTest framework built" },
];

const certificates = [
  {
    name: "Basics of Programming in Web Technology",
    forWhat: "Internship in Basics of Programming in Web Technology at ZeroSoft Technologies - QA internship work covering functional and regression testing, API testing with Postman, SQL validation and defect tracking.",
    issuer: "ZeroSoft Technologies",
    date: "July 2023",
    credential: "https://www.linkedin.com/in/vibhu-n-b91b16217/",
  },
  {     name: "Certificate of Participation — IMSTEM 2025",     forWhat: "Attending and giving an oral presentation of the paper 'Enhancing Palm Leaves Manuscript Recognition using Capsule Networks (CapsNet) in Deep Learning Approaches' at the International Conference on Innovations in Materials Science, Technology, Engineering and Management for Sustainable Development (IMSTEM)-2025, jointly organised by the Department of Science, St. Joseph's College of Engineering, OMR, Chennai and RSP Research Hub, Coimbatore, on 30 & 31 March 2025.",     issuer: "St. Joseph's College of Engineering, OMR, Chennai (with RSP Research Hub, Coimbatore)",     date: "30 & 31 March 2025 (conference dates shown on the certificate)",     credential: "https://www.linkedin.com/feed/update/urn:li:activity:7356369266109005824/",   },   {     name: "Certificate of Publication — IRJAEH",     forWhat: "Publication of the manuscript 'Enhancing Palm Leaves Manuscript Recognition Using Capsule Networks (CapsNet) in Deep Learning Approaches' in the International Research Journal on Advanced Engineering Hub (IRJAEH), Volume 03, Issue 04, April 2025 (e-ISSN 2584-2137).",     issuer: "International Research Journal on Advanced Engineering Hub (IRJAEH)",     date: "April 2025",     credential: "https://www.linkedin.com/feed/update/urn:li:activity:7356366549533839362/",   }, ];  const learning = [
  ["Manual testing", "Test cases, scenarios and asking: what can go wrong here?"],
  ["Jira", "Logging, tracking and retesting defects properly."],
  ["API & SQL", "Postman requests (GET, POST, PUT, DELETE) and validating data with SQL."],
  ["Python", "The language behind my automation - and my Flappy Bird game."],
  ["Selenium + PyTest", "Page Object Model framework for login, cart and checkout flows."],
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
      <section className="flex min-h-[82vh] flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-gray-100 px-6 pb-16 pt-16 text-center dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        
        <h1 className="mb-4 mt-4 text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl md:text-6xl">Hi, I&apos;m <span className="text-emerald-700">Vibhu N</span><br />Python QA Tester</h1> <p className="mb-2 text-base font-medium text-gray-700 sm:text-lg">📍 Thoothukudi, Tamil Nadu — open to relocate anywhere in India</p> <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-semibold text-white"><span className="h-2 w-2 rounded-full bg-white" />Open to Work</p>
        <p className="mb-6 max-w-3xl text-base text-gray-700 sm:text-lg md:text-xl">I build quality in with Python: Selenium and PyTest automation, API testing and sharp manual testing. As a 2025 fresher, I hunt bugs like a hero on a mission — with a cat supervising, of course. 🐱</p>
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {highlights.map((skill) => (<span key={skill} className="rounded-full bg-gray-900 px-4 py-1.5 text-sm font-semibold text-white">{skill}</span>))}
        </div>
        <div className="flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap">
          <a href="#projects" className="rounded-full bg-emerald-600 px-8 py-4 font-semibold text-white shadow-lg hover:bg-emerald-700">View Projects</a>
          <a href="https://github.com/Vibhu7551" target="_blank" rel="noreferrer" className="rounded-full bg-emerald-600 px-8 py-4 font-semibold text-white shadow-lg hover:bg-gray-700">GitHub</a>
          <a href="https://www.linkedin.com/in/vibhu-n-b91b16217/" target="_blank" rel="noreferrer" className="rounded-full bg-emerald-600 px-8 py-4 font-semibold text-white shadow-lg hover:opacity-90">LinkedIn</a>
          <Link to="/resume" className="rounded-full bg-emerald-600 px-8 py-4 font-semibold text-white shadow-lg">Resume</Link>
          <button onClick={copyEmail} className="rounded-full bg-emerald-600 px-8 py-4 font-semibold text-white shadow-lg">{copied ? "Email copied ✓" : "Copy email"}</button>
        </div>
      </section>

      <section className="bg-gray-900 px-6 py-14 text-white">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-center text-3xl font-bold">Proof, not promises</h2>
          <div className="grid gap-6 text-center sm:grid-cols-3">
            {proof.map((item) => (<div key={item.label} className="rounded-3xl border border-gray-700 p-6"><p className="text-3xl font-extrabold text-emerald-400">{item.value}</p><p className="mt-2 text-gray-300">{item.label}</p></div>))}
          </div>
        </div>
      </section>

      <section id="projects" className="bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-3 text-center text-3xl font-bold text-gray-900 sm:text-4xl">Projects</h2>
          <p className="mb-8 text-center text-gray-600">Two focused projects, straight from GitHub — QA automation first.</p>
          <div className="mb-10 flex justify-center gap-3">
            {filters.map((f) => (<button key={f} onClick={() => setFilter(f)} className={filter === f ? "rounded-full bg-emerald-600 px-5 py-2 font-semibold text-white" : "rounded-full border border-gray-300 px-5 py-2 font-semibold text-gray-700"}>{f}</button>))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {visible.map((project) => (
              <article key={project.title} className="rounded-3xl bg-gradient-to-br from-gray-50 to-emerald-50 p-6 shadow-md dark:from-gray-800 dark:to-gray-900">
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-emerald-700">{project.category}</p>
                <h3 className="mb-2 text-xl font-bold text-gray-900">{project.title}</h3>
                <p className="mb-3 text-gray-700">{project.description}</p>
                <p className="mb-4 text-sm font-semibold text-emerald-700">{project.tech}</p>
                <a href={project.link} target="_blank" rel="noreferrer" className="font-semibold text-emerald-700 hover:underline">View on GitHub →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="certificates" className="bg-emerald-50 px-6 py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-3 text-center text-3xl font-bold text-gray-900 sm:text-4xl">Certificates 🎓</h2>
          <p className="mb-10 text-center text-gray-600">Every certificate, with exactly what it was for and who issued it.</p>
          <div className="grid gap-6">
            {certificates.map((cert) => (
              <article key={cert.name} className="rounded-3xl bg-white p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900">{cert.name}</h3>
                <dl className="mt-4 space-y-2 text-gray-700">
                  <div><dt className="inline font-semibold text-gray-900">What it is: </dt><dd className="inline">Certificate — {cert.name}</dd></div>
                  <div><dt className="inline font-semibold text-gray-900">What it was given for: </dt><dd className="inline">{cert.forWhat}</dd></div>
                  <div><dt className="inline font-semibold text-gray-900">Issued by: </dt><dd className="inline">{cert.issuer}</dd></div>
                  <div><dt className="inline font-semibold text-gray-900">Issue date: </dt><dd className="inline">{cert.date}</dd></div>
                  {cert.credential && (<div><dt className="inline font-semibold text-gray-900">Credential: </dt><dd className="inline"><a className="font-semibold text-emerald-700 hover:underline" href={cert.credential} target="_blank" rel="noreferrer">View on LinkedIn →</a></dd></div>)}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="learning-log" className="bg-white px-6 pb-24 pt-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-3 text-center text-3xl font-bold text-gray-900 sm:text-4xl">Learning log 📓</h2>
          <p className="mb-10 text-center text-gray-600">My QA journey so far — small steps, tested daily.</p>
          <ol className="relative space-y-6 border-l-2 border-emerald-200 pl-8">
            {learning.map(([title, text], i) => (
              <li key={title} className="relative">
                <span className="absolute -left-[43px] flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">{i + 1}</span>
                <h3 className="font-bold text-gray-900">{title}</h3><p className="text-gray-700">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 rounded-3xl bg-gray-50 p-6 text-center shadow-md">
            <h3 className="font-bold text-gray-900">Weekly posts — coming soon ✍️</h3>
            <p className="mt-2 text-gray-700">A short QA note every week: one bug, one lesson, one test idea. Until then, follow the work in my <a href="https://github.com/Vibhu7551/selenium-pytest-qa-framework" target="_blank" rel="noreferrer" className="font-semibold text-emerald-700 hover:underline">Selenium + PyTest framework on GitHub →</a></p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
