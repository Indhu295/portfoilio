"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  RxDiscordLogo,
  RxGithubLogo,
  RxInstagramLogo,
  RxTwitterLogo,
  RxLinkedinLogo,
} from "react-icons/rx";
import { FaYoutube, FaFacebook } from "react-icons/fa";
import { useContent } from "@/context/content-context";

// Map icon string names to components
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Instagram: RxInstagramLogo,
  Facebook: FaFacebook,
  Twitter: RxTwitterLogo,
  LinkedIn: RxLinkedinLogo,
  GitHub: RxGithubLogo,
  YouTube: FaYoutube,
  Discord: RxDiscordLogo,
};

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { content } = useContent();

  return (
    <nav aria-label="Main Navigation" className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001427] backdrop-blur-md z-50 px-10">
      {/* Navbar Container */}
      <div className="w-full h-full flex items-center justify-between m-auto px-[10px]">
        {/* Logo + Name */}
        <Link href="#about-me" className="flex items-center group">
          <Image
            src={content.profile.logoImage || "/logo.png"}
            alt="Logo"
            width={70}
            height={70}
            draggable={false}
            className="cursor-pointer group-hover:scale-105 transition"
          />
          <div className="hidden md:flex font-bold ml-[10px] text-gray-200 group-hover:text-purple-300 transition">
            {content.profile.name || "B.indhu"}
          </div>
        </Link>

        {/* Web Navbar Center Links */}
        <div className="hidden md:flex w-[500px] h-full flex-row items-center justify-between md:mr-10">
          <div className="flex items-center justify-between w-full h-auto border border-[rgba(112,66,248,0.38)] bg-[rgba(3,0,20,0.37)] mr-[15px] px-[20px] py-[10px] rounded-full text-gray-200">
            {content.navLinks.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-[rgb(112,66,248)] transition"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Social Icons (Web) - Clean, No Admin Button */}
        <div className="hidden md:flex flex-row items-center gap-4">
          <div className="flex flex-row gap-3">
            {content.socials.map((social) => {
              const Icon = ICON_MAP[social.iconName] || RxGithubLogo;
              return (
                <Link
                  href={social.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  key={social.name}
                  className="hover:scale-110 transition"
                  title={social.name}
                >
                  <Icon className="h-5 w-5 text-gray-300 hover:text-purple-400 transition" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Hamburger Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none text-3xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[65px] left-0 w-full bg-[#030014]/95 backdrop-blur-xl p-5 flex flex-col items-center text-gray-300 md:hidden border-b border-purple-950 shadow-2xl">
          <div className="flex flex-col items-center gap-4 w-full">
            {content.navLinks.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-[rgb(112,66,248)] transition text-center py-1"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mt-5 pt-4 border-t border-purple-950 w-full">
            {content.socials.map((social) => {
              const Icon = ICON_MAP[social.iconName] || RxGithubLogo;
              return (
                <Link
                  href={social.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  key={social.name}
                  title={social.name}
                >
                  <Icon className="h-6 w-6 text-white hover:text-purple-400 transition" />
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};