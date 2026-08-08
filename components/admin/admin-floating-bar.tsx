"use client";

import React from "react";
import Link from "next/link";
import { useAdminAuth } from "@/context/auth-context";

export const AdminFloatingBar: React.FC = () => {
  const { isAuthenticated, username, logout, openLoginModal } = useAdminAuth();

  return (
    <aside
      aria-label="Admin Control Bar"
      className="fixed bottom-6 right-6 z-[60] flex items-center gap-2 animate-in fade-in slide-in-from-bottom-5 duration-300"
    >
      {isAuthenticated ? (
        <div className="flex items-center gap-2 p-1.5 pr-3 bg-[#07031e]/90 border border-[#7042f88b] rounded-full shadow-xl shadow-purple-950/80 backdrop-blur-md">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center text-xs font-bold text-white shadow-md">
            👑
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-semibold text-purple-200">
              Admin: <span className="text-cyan-300">{username || "Syam"}</span>
            </span>
          </div>

          <Link
            href="/admin"
            className="ml-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-medium transition shadow-md shadow-purple-600/30 flex items-center gap-1.5"
          >
            <span>Dashboard</span>
            <span>⚙️</span>
          </Link>

          <button
            type="button"
            onClick={logout}
            className="px-2.5 py-1.5 text-xs text-gray-400 hover:text-red-400 rounded-full transition"
            title="Logout of Admin"
          >
            Logout
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={openLoginModal}
          className="group flex items-center gap-2 px-4 py-2.5 bg-[#07031e]/80 hover:bg-[#07031e] border border-[#7042f88b] hover:border-purple-400 rounded-full shadow-lg shadow-purple-950/60 backdrop-blur-md text-xs font-medium text-gray-200 hover:text-white transition duration-200"
        >
          <span className="text-purple-400 group-hover:rotate-12 transition-transform">🔒</span>
          <span>Admin Portal</span>
        </button>
      )}
    </aside>
  );
};
