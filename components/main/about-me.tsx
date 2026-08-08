"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { SparklesIcon } from "@heroicons/react/24/solid";
import { useContent } from "@/context/content-context";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";

export const AboutMe = () => {
  const { content } = useContent();
  const about = content.aboutMe || {
    badge: "About Me & Introduction",
    greeting: "Hello, I'm Syam 👋",
    name: "Syam",
    role: "Full Stack Software Engineer & 3D Interactive Web Creator",
    bioParagraph1:
      "I am a passionate software engineer with a deep love for architecting cutting-edge digital experiences. Combining modern full-stack engineering with 3D graphics, responsive animations, and robust backend systems, I transform complex ideas into intuitive, high-performance web applications.",
    bioParagraph2:
      "With a strong foundation across React, Next.js 14, Node.js, and cloud ecosystems, I specialize in building end-to-end products that prioritize user experience, performance, and scalability. Whether it's crafting immersive Three.js visuals or engineering distributed server APIs, I take pride in every line of code.",
    stats: [
      { label: "Years of Experience", value: "5+", icon: "🚀" },
      { label: "Projects Completed", value: "25+", icon: "💼" },
      { label: "Tech Stack Mastery", value: "15+", icon: "⚡" },
      { label: "Code Quality & Uptime", value: "99.9%", icon: "⭐" },
    ],
    highlights: [
      {
        title: "Full-Stack Web Architecture",
        description:
          "Designing resilient, secure, and blazing-fast web architectures powered by Next.js, TypeScript, and modern state management.",
        icon: "💻",
      },
      {
        title: "3D Graphics & Animations",
        description:
          "Crafting breathtaking 3D space environments and interactive canvases using Three.js, React Three Fiber, and Framer Motion.",
        icon: "🌌",
      },
      {
        title: "Scalable Cloud & APIs",
        description:
          "Engineering robust REST & GraphQL backends, database models (PostgreSQL, MongoDB, Prisma), and Firebase cloud sync.",
        icon: "⚡",
      },
    ],
    contactEmail: "syam@example.com",
    location: "Global / Remote",
  };

  return (
    <section
      id="about-me"
      className="relative z-[20] w-full flex flex-col items-center justify-center px-4 sm:px-10 md:px-20 py-16"
    >
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-72 h-72 bg-cyan-600/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Glassmorphic Wrapper */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="w-full max-w-6xl rounded-3xl backdrop-blur-2xl bg-[rgba(7,3,30,0.55)] border border-[rgba(112,66,248,0.35)] shadow-[0_0_50px_rgba(112,66,248,0.18)] p-6 sm:p-10 md:p-14 relative overflow-hidden"
      >
        {/* Subtle decorative grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(#7042f822_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none opacity-40" />

        {/* Top Badge */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <motion.div
            variants={slideInFromTop}
            className="Welcome-box py-[6px] px-[14px] border border-[#7042f88b] opacity-[0.9] mb-4"
          >
            <SparklesIcon className="text-[#b49bff] mr-[8px] h-4 w-4" />
            <h2 className="Welcome-text text-[12px] font-semibold tracking-wide">
              {about.badge || "About Me & Introduction"}
            </h2>
          </motion.div>

          <motion.h2
            variants={slideInFromLeft(0.3)}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            {about.greeting || "Hello, I'm Syam 👋"}
          </motion.h2>

          <motion.p
            variants={slideInFromRight(0.4)}
            className="text-sm sm:text-lg font-medium text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-300 to-cyan-400 mt-2 max-w-2xl"
          >
            {about.role || "Full Stack Software Engineer & 3D Interactive Web Creator"}
          </motion.p>
        </div>

        {/* Bio Paragraphs */}
        <motion.div
          variants={slideInFromLeft(0.5)}
          className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8 text-gray-300 text-sm sm:text-base leading-relaxed"
        >
          <div className="p-5 sm:p-6 rounded-2xl bg-[#030014]/50 border border-[#7042f82e] backdrop-blur-md">
            <p>{about.bioParagraph1}</p>
          </div>
          <div className="p-5 sm:p-6 rounded-2xl bg-[#030014]/50 border border-[#7042f82e] backdrop-blur-md">
            <p>{about.bioParagraph2}</p>
          </div>
        </motion.div>

        {/* Stats Row in Glass Cards */}
        {about.stats && about.stats.length > 0 && (
          <motion.div
            variants={slideInFromTop}
            className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8"
          >
            {about.stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[rgba(15,8,45,0.6)] border border-[#7042f844] hover:border-purple-400/80 transition-all duration-300 flex flex-col items-center text-center shadow-lg group hover:scale-[1.03]"
              >
                <span className="text-xl mb-1">{stat.icon || "⭐"}</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-cyan-300 transition">
                  {stat.value}
                </span>
                <span className="text-[11px] sm:text-xs text-gray-400 mt-1 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        )}

        {/* Feature Highlights Grid */}
        {about.highlights && about.highlights.length > 0 && (
          <motion.div
            variants={slideInFromRight(0.6)}
            className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 mt-8"
          >
            {about.highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[rgba(10,5,32,0.65)] border border-[#7042f838] hover:border-cyan-400/60 transition-all duration-300 flex flex-col justify-between group shadow-md"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-800/60 flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Call to Actions Bar */}
        <motion.div
          variants={slideInFromTop}
          className="relative z-10 mt-10 pt-6 border-t border-[#7042f833] flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Available for new projects & full-stack roles</span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="#projects"
              className="py-2.5 px-6 button-primary text-xs font-semibold text-white rounded-xl hover:scale-105 transition"
            >
              Explore My Projects 💼
            </Link>
            <Link
              href="mailto:syam@example.com"
              className="py-2.5 px-6 rounded-xl bg-[#030014]/80 border border-[#7042f88b] hover:border-cyan-400 text-xs font-semibold text-gray-200 hover:text-white transition"
            >
              Get in Touch ✉️
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
