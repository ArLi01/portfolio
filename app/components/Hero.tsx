"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen flex flex-col justify-center items-center text-center px-4 bg-gray-50"
    >
      <h1 className="text-5xl font-bold mb-4">
        Hi, I'm <span className="text-blue-500">Arwin Ligouri M. Sian</span>
      </h1>

      <h2 className="text-2xl font-semibold mb-4 text-gray-700">
        Full-Stack Web Developer
      </h2>

      <p className="text-lg text-gray-600 max-w-xl mb-6">
        I build modern and responsive web applications using React, Next.js, and other cutting-edge technologies.
        I’m passionate about creating clean, efficient, and user-friendly digital experiences.
      </p>

      <Link href="#projects">
        <button className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">
          View My Work
        </button>
      </Link>
    </section>
  );
}
