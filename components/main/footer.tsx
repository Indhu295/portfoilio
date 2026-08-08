"use client";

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

const FOOTER_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  YouTube: FaYoutube,
  Facebook: FaFacebook,
  GitHub: RxGithubLogo,
  Discord: RxDiscordLogo,
  Instagram: RxInstagramLogo,
  Twitter: RxTwitterLogo,
  LinkedIn: RxLinkedinLogo,
};

export const Footer = () => {
  const { content } = useContent();
  const { footer, profile } = content;

  return (
    <footer aria-label="Site Footer" className="w-full h-full bg-transparent text-gray-200 shadow-lg p-[15px] z-[20] relative">
      <div className="w-full flex flex-col items-center justify-center m-auto max-w-6xl">
        <div className="w-full h-full flex flex-row items-start justify-around flex-wrap gap-8 py-8">
          {footer.columns.map((column) => (
            <div
              key={column.title}
              className="min-w-[200px] h-auto flex flex-col items-center sm:items-start justify-start"
            >
              <h3 className="font-bold text-[16px] text-white mb-3 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                {column.title}
              </h3>
              {column.links.map(({ iconName, name, link }) => {
                const Icon = iconName ? FOOTER_ICON_MAP[iconName] : null;
                return (
                  <Link
                    key={`${column.title}-${name}`}
                    href={link || "#"}
                    target={link?.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer noopener"
                    className="flex flex-row items-center my-2 text-gray-300 hover:text-purple-400 transition"
                  >
                    {Icon && <Icon className="mr-2 h-4 w-4" />}
                    <span className="text-[14px]">{name}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mb-6 mt-4 text-xs text-center text-gray-400 border-t border-purple-950/60 pt-6 w-full">
          {footer.copyrightText ||
            `© ${profile.name || "Syam"} ${new Date().getFullYear()} Inc. All rights reserved.`}
        </div>
      </div>
    </footer>
  );
};
