"use client";

import React, { useState } from "react";
import { SparklesIcon } from "@heroicons/react/24/solid";
import { useContent } from "@/context/content-context";
import { CertificationCard } from "@/components/sub/certification-card";

export const Certifications = () => {
  const { content } = useContent();
  const [viewMode, setViewMode] = useState<"ticker" | "grid">("ticker");
  const [isPaused, setIsPaused] = useState(false);

  const certSection = content.certifications || {
    titlePrefix: "Licenses &",
    titleGradient: "Certifications",
    titleSuffix: "",
    badgeText: "Verified Credentials",
    subtitle: "Professional certifications and technical skill specializations",
    items: [],
  };

  const items = certSection.items || [];

  return (
    <section
      id="certifications"
      className="flex flex-col items-center justify-center py-20 z-[20] relative w-full overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-purple-600/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-cyan-600/15 rounded-full blur-[130px] pointer-events-none" />

      {/* Header Info */}
      <div className="flex flex-col items-center justify-center text-center mb-8 px-6 sm:px-10">
        {/* Top badge */}
        <div className="Welcome-box py-[6px] px-[14px] border border-[#7042f88b] opacity-[0.9] mb-4">
          <SparklesIcon className="text-[#b49bff] mr-[8px] h-4 w-4" />
          <h2 className="Welcome-text text-[12px] font-semibold tracking-wide">
            {certSection.badgeText || "Verified Credentials"}
          </h2>
        </div>

        {/* Section Title */}
        <h1 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-400 to-cyan-400 py-2">
          {certSection.titlePrefix || "Licenses &"}{" "}
          <span className="text-white">{certSection.titleGradient || "Certifications"}</span>
          {certSection.titleSuffix ? ` ${certSection.titleSuffix}` : ""}
        </h1>

        <p className="text-xs sm:text-sm text-gray-400 mt-2 max-w-xl">
          {certSection.subtitle ||
            "Professional certifications, industry qualifications, and verified skill specializations."}
        </p>

        {/* View Toggle Bar & Live Status */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <div className="bg-[#030014]/90 border border-[#7042f855] p-1 rounded-2xl flex items-center gap-1 shadow-lg">
            <button
              type="button"
              onClick={() => setViewMode("ticker")}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                viewMode === "ticker"
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/40"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <span>⚡</span>
              <span>Live News Ticker</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                viewMode === "grid"
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/40"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <span>📑</span>
              <span>Full Grid View</span>
            </button>
          </div>

          {viewMode === "ticker" && (
            <div className="text-[11px] font-mono text-purple-300 bg-purple-950/60 border border-purple-800/40 px-3 py-1.5 rounded-xl flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Hover anywhere to pause ticker</span>
            </div>
          )}
        </div>
      </div>

      {/* 1. NEWS SCROLL TICKER MODE (Continuous Marquee) */}
      {viewMode === "ticker" && (
        <div
          className="w-full relative py-4 overflow-hidden mask-fade-edges"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Gradient left/right edge fade for smooth visual entry/exit */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#030014] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#030014] to-transparent z-10 pointer-events-none" />

          {/* Marquee Row: Duplicated for infinite continuous looping */}
          <div
            className="animate-marquee flex gap-6 px-4"
            style={{ animationPlayState: isPaused ? "paused" : "running" }}
          >
            {/* Primary Track */}
            {items.map((cert, idx) => (
              <CertificationCard
                key={cert.id || `ticker-1-${idx}`}
                id={cert.id || `c-${idx}`}
                title={cert.title}
                issuer={cert.issuer}
                issueDate={cert.issueDate}
                expiryDate={cert.expiryDate}
                credentialId={cert.credentialId}
                credentialUrl={cert.credentialUrl}
                image={cert.image}
                skills={cert.skills}
                badgeColor={cert.badgeColor}
                isCompact={true}
              />
            ))}

            {/* Seamless Duplicate Track for continuous infinity loop */}
            {items.map((cert, idx) => (
              <CertificationCard
                key={`duplicate-${cert.id || idx}`}
                id={cert.id || `c-dup-${idx}`}
                title={cert.title}
                issuer={cert.issuer}
                issueDate={cert.issueDate}
                expiryDate={cert.expiryDate}
                credentialId={cert.credentialId}
                credentialUrl={cert.credentialUrl}
                image={cert.image}
                skills={cert.skills}
                badgeColor={cert.badgeColor}
                isCompact={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* 2. FULL GRID VIEW MODE */}
      {viewMode === "grid" && (
        <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 px-6 sm:px-10 md:px-14 animate-in fade-in duration-300">
          {items.map((cert, idx) => (
            <CertificationCard
              key={cert.id || `grid-${idx}`}
              id={cert.id || `c-${idx}`}
              title={cert.title}
              issuer={cert.issuer}
              issueDate={cert.issueDate}
              expiryDate={cert.expiryDate}
              credentialId={cert.credentialId}
              credentialUrl={cert.credentialUrl}
              image={cert.image}
              skills={cert.skills}
              badgeColor={cert.badgeColor}
              isCompact={false}
            />
          ))}
        </div>
      )}
    </section>
  );
};
