import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/resume", "Resume"],
  ["/contact", "Contact"],
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("theme") === "dark"; } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  }, [dark]);

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-2xl font-bold text-indigo-400">My Portfolio</Link>
        <div className="hidden items-center space-x-6 md:flex">
          {links.map(([to, label]) => (
            <Link key={to} to={to} className="hover:text-indigo-400">{label}</Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setDark(!dark)} aria-label="Toggle dark mode" aria-pressed={dark} className="rounded-full border border-gray-600 px-3 py-1 text-sm hover:border-indigo-400">
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
          <button type="button" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu" className="text-2xl text-gray-300 hover:text-white focus:outline-none md:hidden">
            {isOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="space-y-2 bg-gray-800 px-4 py-3 md:hidden">
          {links.map(([to, label]) => (
            <Link key={to} to={to} onClick={() => setIsOpen(false)} className="block hover:text-indigo-400">{label}</Link>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
