"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useContent } from "@/context/content-context";
import { slideInFromLeft, slideInFromRight } from "@/lib/motion";

export const TopIntro = () => {
  const { content } = useContent();
  const top = content.topIntro || {
    greetingPrefix: "Hello, I'm",
    name: "B.indhu",
    descriptionPrefix: "I’m a passionate ",
    highlightedRole1: "Full-Stack Developer",
    descriptionMiddle: ", Android Developer, and ",
    highlightedRole2: "UI/UX Designer",
    descriptionSuffix:
      " who loves turning ideas into creative, user-friendly digital solutions. I enjoy learning new technologies, solving real-world problems, and building applications that are both functional and visually engaging.",
    ctaText: "Say Hello!",
    ctaLink: "mailto:indhu@example.com",
    portraitImage: "/1786120133502.jpeg",
  };

  return (
    <section
      id="about-me"
      className="relative z-[20] w-full min-h-[85vh] flex items-center justify-center px-6 sm:px-12 md:px-20 pt-32 pb-16 overflow-hidden"
    >
      {/* Ambient gradient nebula lighting in the background */}
      <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-pink-600/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-600/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Bold Typography, Highlighted Badges, CTA */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideInFromLeft(0.3)}
          className="lg:col-span-7 flex flex-col justify-center text-left"
        >
          <h1 className="text-5xl sm:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
            <span>{top.greetingPrefix || "Hello, I'm"}</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
              {top.name || "B.indhu"}
            </span>
          </h1>

          <p className="text-base sm:text-xl text-gray-300 max-w-2xl leading-relaxed mt-6 font-normal">
            {top.descriptionPrefix || "I’m a passionate "}
            {top.highlightedRole1 && (
              <span className="inline-block bg-pink-500/20 text-pink-300 font-semibold px-2.5 py-0.5 rounded-lg border border-pink-500/40 shadow-sm mx-1">
                {top.highlightedRole1}
              </span>
            )}
            {top.descriptionMiddle !== undefined ? top.descriptionMiddle : ", Android Developer, and "}
            {top.highlightedRole2 && (
              <span className="inline-block bg-purple-500/20 text-purple-300 font-semibold px-2.5 py-0.5 rounded-lg border border-purple-500/40 shadow-sm mx-1">
                {top.highlightedRole2}
              </span>
            )}{" "}
            {top.descriptionSuffix ||
              "who loves turning ideas into creative, user-friendly digital solutions. I enjoy learning new technologies, solving real-world problems, and building applications that are both functional and visually engaging."}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={top.ctaLink || "mailto:indhu@example.com"}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-sm shadow-xl shadow-purple-600/40 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              {top.ctaText || "Say Hello!"}
            </Link>

            <Link
              href="#projects"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-2xl bg-[#07031e]/70 border border-[#7042f88b] hover:border-cyan-400 text-gray-200 hover:text-white font-semibold text-sm backdrop-blur-md hover:scale-105 transition-all duration-300"
            >
              View Projects 💼
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Sleek Portrait Card Matching Reference Screenshot */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideInFromRight(0.5)}
          className="lg:col-span-5 flex items-center justify-center relative"
        >
          {/* Ambient card back glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/30 to-cyan-500/20 rounded-[40px] blur-2xl -z-10 transform scale-95" />

          <div className="w-full max-w-[460px] aspect-[4/5] rounded-[36px] bg-gradient-to-b from-[#ffffff]/90 via-[#f5f5f7]/95 to-[#ececee] p-2 sm:p-3 shadow-2xl shadow-purple-950/60 border border-white/40 overflow-hidden relative group">
            <div className="w-full h-full rounded-[28px] overflow-hidden relative bg-neutral-100 flex items-end justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={top.portraitImage || "/1786120133502.jpeg"}
                alt={top.name || "Portrait"}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 select-none"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
