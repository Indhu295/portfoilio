"use client";

import Image from "next/image";
import Link from "next/link";
import { RxGithubLogo } from "react-icons/rx";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  link: string;
  githubLink?: string;
  tags?: string[];
};

export const ProjectCard = ({
  src,
  title,
  description,
  link,
  githubLink,
  tags,
}: ProjectCardProps) => {
  const isExternalImage = src.startsWith("http") || src.startsWith("data:");

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-xl border border-[#2A0E61] bg-[#030014]/60 backdrop-blur-md flex flex-col justify-between group hover:border-purple-500/80 transition-all duration-300">
      {/* Project Thumbnail */}
      <div className="relative h-64 w-full overflow-hidden bg-black/40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-transparent opacity-80" />
      </div>

      {/* Content */}
      <div className="relative p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <h2 className="text-2xl font-bold text-white group-hover:text-purple-300 transition">
              {title}
            </h2>
            {githubLink && (
              <Link
                href={githubLink}
                target="_blank"
                rel="noreferrer noopener"
                className="p-1.5 rounded-lg bg-purple-950/60 hover:bg-purple-900 border border-purple-800 text-gray-300 hover:text-white transition"
                title="View GitHub Repository"
              >
                <RxGithubLogo className="w-5 h-5" />
              </Link>
            )}
          </div>

          <p className="mt-2 text-sm text-gray-300 leading-relaxed line-clamp-4">
            {description}
          </p>

          {/* Tags */}
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-4">
              {tags.map((tag, i) => (
                <span
                  key={i}
                  className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-purple-950/80 text-purple-300 border border-purple-800/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Live Demo Button */}
        <div className="mt-6 pt-4 border-t border-purple-950/80 flex items-center justify-between">
          <Link
            href={link || "#"}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-cyan-400 text-white font-semibold text-xs shadow-lg shadow-purple-600/30 transition duration-200"
          >
            <span>Live Demo</span>
            <span>↗</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
