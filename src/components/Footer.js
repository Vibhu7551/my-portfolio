import React from "react";

function Footer() {
  return (
    <footer className="relative z-10 -mt-16 text-center text-white">
      {/* Fade the page background smoothly into the footer instead of
          leaving a hard strip of the page gradient above it. The
          negative top margin overlaps the bottom of every page, so
          the transparent-to-dark gradient blends with whatever
          background each page ends with. */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-16 bg-gradient-to-b from-transparent via-gray-900/40 to-gray-900"
      />
      <div className="bg-gray-900 px-4 pb-6 pt-2">
        <p>© {new Date().getFullYear()} My Portfolio | Built with React + Tailwind | Designed By Vibhu</p>
      </div>
    </footer>
  );
}

export default Footer;
