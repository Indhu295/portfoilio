"use client";

import React from "react";
import Link from "next/link";
import { CheckBadgeIcon } from "@heroicons/react/24/solid";
import { CertificationItem } from "@/types/content";

export const CertificationCard: React.FC<CertificationItem & { isCompact?: boolean }> = ({
  title,
  issuer,
  issueDate,
  hasCredentialId,
  credentialId,
  credentialUrl,
  image,
  skills,
  badgeColor,
  isCompact = false,
}) => {
  const showCredentialPill =
    (hasCredentialId === true || (hasCredentialId !== false && Boolean(credentialId))) &&
    Boolean(credentialId && credentialId.trim());

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-[#7042f855] hover:border-cyan-400 bg-[#030014]/85 backdrop-blur-2xl p-5 sm:p-6 shadow-2xl hover:shadow-[0_0_50px_rgba(112,66,248,0.35)] transition-all duration-300 flex flex-col justify-between group ${
        isCompact ? "w-[340px] sm:w-[400px] shrink-0" : "w-full"
      }`}
    >
      {/* Ambient gradient lighting glow */}
      <div
        className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-20 group-hover:opacity-50 transition-opacity bg-gradient-to-br ${
          badgeColor || "from-purple-600 via-indigo-600 to-cyan-500"
        } pointer-events-none`}
      />

      <div>
        {/* Top Header: Organization badge + Issue Date */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-700/60 text-purple-300 text-[11px] font-semibold tracking-wide shadow-sm">
            <CheckBadgeIcon className="w-4 h-4 text-cyan-400" />
            <span>{issuer || "Certified"}</span>
          </div>

          <span className="text-xs text-gray-400 font-mono font-medium">
            {issueDate || "2024"}
          </span>
        </div>

        {/* Certificate Title */}
        <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug line-clamp-2">
          {title}
        </h3>

        {/* PROMINENT CERTIFICATE PNG IMAGE DISPLAY */}
        <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gradient-to-b from-[#080221] to-[#02000d] border border-purple-800/60 my-4 group-hover:border-cyan-400/90 transition-all duration-300 shadow-inner flex items-center justify-center p-2">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={`${title} certificate`}
              className="w-full h-full object-contain object-center rounded-xl group-hover:scale-105 transition-transform duration-500 select-none shadow-md"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-4 text-gray-500">
              <span className="text-4xl mb-1.5">📜</span>
              <span className="text-xs font-semibold text-gray-400">Certificate Image</span>
            </div>
          )}
        </div>

        {/* Credential ID if enabled and present */}
        {showCredentialPill && credentialId ? (
          <div className="text-[11px] font-mono text-gray-400 bg-black/60 border border-purple-950 px-2.5 py-1 rounded-lg inline-block mb-3">
            ID: <span className="text-gray-200 font-semibold">{credentialId}</span>
          </div>
        ) : null}

        {/* Skills / Topics Badges */}
        {skills && skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill, idx) => (
              <span
                key={idx}
                className="text-[10px] sm:text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-purple-950/90 text-purple-200 border border-purple-800/60 group-hover:border-cyan-500/50 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Action Footer: Clean Verification link */}
      <div className="mt-5 pt-3.5 border-t border-[#7042f833] flex items-center justify-between">
        <Link
          href={credentialUrl || "#"}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-semibold text-xs shadow-md shadow-purple-600/30 hover:scale-105 transition-all duration-200"
        >
          <span>Verify Credential</span>
          <span>↗</span>
        </Link>
      </div>
    </div>
  );
};
