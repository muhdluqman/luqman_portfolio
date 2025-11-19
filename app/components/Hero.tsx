import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center px-6 text-center"
      aria-labelledby="hero-heading"
    >
      <h1
        id="hero-heading"
        className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight"
      >
        Hi, I&apos;m{" "}
        <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Luqman
        </span>
      </h1>

      <p className="mt-6 text-base md:text-lg text-gray-300 max-w-3xl">
        I&apos;m a full‑stack software engineer building production-ready, user-focused applications
        across mobile and web. I design and implement both front-end experiences and backend
        systems — from responsive Next.js and React Native/Flutter user interfaces to robust APIs,
        data models and deployments. My backend work includes .NET (C#), MS SQL and Laravel (PHP)
        for building scalable REST APIs, authentication, reporting and integrations. On the front
        end I specialize in Flutter, React Native and Next.js with TypeScript to deliver polished
        cross-platform apps.
      </p>

      {/* Split the skill chips into two rows so badges don't stretch into one long line */}
      <div className="mt-6 flex flex-col items-center gap-3">
        <div className="flex flex-wrap justify-center gap-2">
          <span className="px-3 py-1 rounded-full bg-white/6 text-sm text-gray-100">Flutter</span>
          <span className="px-3 py-1 rounded-full bg-white/6 text-sm text-gray-100">React Native</span>
          <span className="px-3 py-1 rounded-full bg-white/6 text-sm text-gray-100">Next.js</span>
          <span className="px-3 py-1 rounded-full bg-white/6 text-sm text-gray-100">Laravel</span>
          <span className="px-3 py-1 rounded-full bg-white/6 text-sm text-gray-100">.NET / C#</span>
          <span className="px-3 py-1 rounded-full bg-white/6 text-sm text-gray-100">TypeScript</span>
        </div>

        <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-100">
          <span className="px-3 py-1 rounded-full bg-white/4">Java / Kotlin</span>
          <span className="px-3 py-1 rounded-full bg-white/4">Swift</span>
          <span className="px-3 py-1 rounded-full bg-white/4">MS SQL</span>
          <span className="px-3 py-1 rounded-full bg-white/4">MySQL</span>
          <span className="px-3 py-1 rounded-full bg-white/4">Firebase</span>
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-lg bg-purple-500 hover:bg-purple-600 text-white px-5 py-2 shadow-md transition"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 text-white px-5 py-2 hover:bg-white/5 transition"
        >
          Contact Me
        </a>
      </div>

      <p className="mt-6 text-xs text-gray-400 max-w-2xl">
        I build end-to-end solutions — front-end applications and user experiences, plus back-end
        systems and APIs using Laravel, .NET and MS SQL. Available for freelance & full-time
        opportunities.
      </p>
    </section>
  );
}