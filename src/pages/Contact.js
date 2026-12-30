import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // No backend: open the visitor's own mail app, pre-addressed to Vibhu.
  const sendEmail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:vibhu7551@gmail.com?subject=${subject}&body=${body}`;
  };

  const field = "w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600";
  return (
    <section className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-gray-100 px-6 pb-24 pt-16 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-xl sm:p-10">
        <p className="text-center text-4xl" aria-hidden="true">🐱</p>
        <h2 className="mb-2 text-center text-4xl font-bold text-gray-900">Contact Me</h2>
        <p className="mb-6 text-center text-gray-600">Open to QA roles — Thoothukudi, Tamil Nadu, open to relocate anywhere in India. This form opens your mail app, addressed to vibhu7551@gmail.com.</p>
        <form onSubmit={sendEmail} className="space-y-4">
          <label className="block"><span className="mb-1 block font-semibold text-gray-800">Your name</span><input type="text" name="name" value={form.name} onChange={update} placeholder="Your Name" required className={field} /></label>
          <label className="block"><span className="mb-1 block font-semibold text-gray-800">Your email</span><input type="email" name="email" value={form.email} onChange={update} placeholder="Your Email" required className={field} /></label>
          <label className="block"><span className="mb-1 block font-semibold text-gray-800">Message</span><textarea name="message" value={form.message} onChange={update} placeholder="Your Message" rows="5" required className={field} /></label>
          <button type="submit" className="w-full rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700">Send via my mail app ✉️</button>
        </form>
        <div className="mt-10 text-center">
          <h3 className="mb-4 text-lg font-semibold text-gray-800">Connect with me</h3>
          <div className="flex justify-center gap-4">
            <a href="https://github.com/Vibhu7551" target="_blank" rel="noreferrer" className="rounded-full bg-gray-900 px-6 py-2.5 font-semibold text-white">GitHub</a>
            <a href="https://www.linkedin.com/in/vibhu-n-b91b16217/" target="_blank" rel="noreferrer" className="rounded-full bg-[#0a66c2] px-6 py-2.5 font-semibold text-white">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
