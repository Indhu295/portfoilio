"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAdminAuth } from "@/context/auth-context";
import { useContent } from "@/context/content-context";
import { ImageUploader } from "@/components/admin/image-uploader";
import { testImgBBKey } from "@/lib/api-service";
import { ProjectItem, SkillItem, CertificationItem } from "@/types/content";

type AdminTab = "hero" | "about" | "certifications" | "projects" | "skills" | "encryption" | "footer" | "api";

export default function AdminPage() {
  const { isAuthenticated, username, login, logout } = useAdminAuth();
  const {
    content,
    updateProfile,
    updateTopIntro,
    updateHero,
    updateAboutMe,
    updateCertificationsSection,
    updateEncryption,
    updateFooter,
    updateApiConfig,
    updateContent,
    saveContent,
    resetToDefaults,
    exportContentJson,
    importContentJson,
    addCertification,
    updateCertification,
    deleteCertification,
    addProject,
    updateProject,
    deleteProject,
    addSkill,
    updateSkill,
    deleteSkill,
  } = useContent();

  const [activeTab, setActiveTab] = useState<AdminTab>("hero");
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [imgbbTestStatus, setImgbbTestStatus] = useState<string | null>(null);
  const [isTestingImgBB, setIsTestingImgBB] = useState(false);

  // Login form state for unauthenticated state
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  // Certification Editing Modal State
  const [editingCert, setEditingCert] = useState<CertificationItem | null>(null);
  const [isNewCertModalOpen, setIsNewCertModalOpen] = useState(false);
  const [newCert, setNewCert] = useState<Omit<CertificationItem, "id">>({
    title: "",
    issuer: "",
    issueDate: "2024",
    credentialId: "",
    credentialUrl: "https://example.com",
    image: "/projects/project-1.png",
    skills: ["React", "TypeScript"],
    badgeColor: "from-blue-600 to-indigo-600",
  });
  const [certSkillsInput, setCertSkillsInput] = useState("");

  // Project Editing Modal State
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [newProject, setNewProject] = useState<Omit<ProjectItem, "id">>({
    title: "",
    description: "",
    image: "/projects/project-1.png",
    link: "https://example.com",
    githubLink: "https://github.com",
    tags: ["React", "Next.js"],
  });
  const [projectTagsInput, setProjectTagsInput] = useState("");

  // Skill Editing Modal State
  const [skillCategoryFilter, setSkillCategoryFilter] = useState<string>("all");
  const [isNewSkillModalOpen, setIsNewSkillModalOpen] = useState(false);
  const [newSkill, setNewSkill] = useState<Omit<SkillItem, "id">>({
    skill_name: "",
    image: "react.png",
    width: 80,
    height: 80,
    category: "main",
  });

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const res = await login(loginUser, loginPass);
    if (!res.success) {
      setLoginError(res.error || "Invalid username or password");
    }
  };

  const handleGlobalSave = async () => {
    setIsSaving(true);
    setSaveStatus("Saving changes...");
    try {
      const res = await saveContent();
      setSaveStatus(res.message);
    } catch {
      setSaveStatus("Saved locally!");
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaveStatus(null), 4000);
    }
  };

  const handleTestImgBB = async () => {
    const key = content.apiConfig.imgbbApiKey?.trim();
    if (!key) {
      setImgbbTestStatus("Please enter an ImgBB API key first");
      return;
    }
    setIsTestingImgBB(true);
    setImgbbTestStatus("Testing key with ImgBB API...");
    try {
      const res = await testImgBBKey(key);
      setImgbbTestStatus(res.message);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Test failed";
      setImgbbTestStatus(`Error: ${msg}`);
    } finally {
      setIsTestingImgBB(false);
    }
  };

  const handleExport = () => {
    const json = exportContentJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `space-portfolio-content-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const str = event.target?.result as string;
      const res = importContentJson(str);
      if (res.success) {
        alert("Content successfully imported!");
      } else {
        alert(`Failed to import: ${res.error}`);
      }
    };
    reader.readAsText(file);
  };

  // If not logged in, render the sleek login screen
  if (!isAuthenticated) {
    return (
      <main className="min-h-screen w-full bg-[#030014] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-md bg-[#07031e]/90 border border-[#7042f88b] rounded-2xl p-8 shadow-2xl shadow-purple-950/80 backdrop-blur-xl relative z-10">
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-tr from-purple-600 to-cyan-500 p-0.5 shadow-lg shadow-purple-500/50 flex items-center justify-center">
              <div className="w-full h-full bg-[#07031e] rounded-2xl flex items-center justify-center text-2xl">
                🚀
              </div>
            </div>
            <h1 className="text-2xl font-bold text-white">
              Space Portfolio <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Admin</span>
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Sign in to manage projects, skills, hero, and API integrations
            </p>
          </div>

          {loginError && (
            <div className="mb-4 p-3 rounded-xl bg-red-950/60 border border-red-800/60 text-xs text-red-300">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                Admin Username
              </label>
              <input
                type="text"
                required
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="Enter username"
                className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                Admin Password
              </label>
              <input
                type="password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-lg shadow-purple-600/30 transition duration-200"
            >
              Sign In to Dashboard
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-xs text-gray-400 hover:text-purple-300 transition"
            >
              ← Return to Live Website
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#030014] text-gray-100 flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-[#07031e]/90 border-b border-[#7042f88b] backdrop-blur-xl px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 shadow-lg shadow-purple-950/40">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-white hover:text-purple-300 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center text-sm font-bold shadow-md shadow-purple-600/40">
              🚀
            </div>
            <div>
              <span className="font-bold text-base tracking-wide text-white">
                Space<span className="text-cyan-400">Admin</span>
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs px-2 py-0.5 rounded-full bg-purple-950 border border-purple-800 text-purple-300">
                User: {username || "Syam"}
              </span>
            </div>
          </Link>
        </div>

        {/* Global Action Buttons */}
        <div className="flex items-center gap-2.5">
          {saveStatus && (
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-3 py-1.5 rounded-lg animate-in fade-in">
              {saveStatus}
            </span>
          )}

          <button
            type="button"
            onClick={handleGlobalSave}
            disabled={isSaving}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-xs font-semibold shadow-lg shadow-purple-600/30 transition flex items-center gap-1.5 disabled:opacity-50"
          >
            <span>{isSaving ? "Saving..." : "💾 Save & Publish"}</span>
          </button>

          <Link
            href="/"
            target="_blank"
            className="px-3.5 py-2 rounded-xl bg-[#030014] border border-[#7042f88b] hover:border-purple-400 text-xs font-medium text-gray-300 hover:text-white transition flex items-center gap-1"
          >
            <span>Preview Site</span>
            <span>↗</span>
          </Link>

          <button
            type="button"
            onClick={logout}
            className="px-3 py-2 rounded-xl bg-red-950/40 border border-red-800/40 hover:bg-red-900/60 text-xs text-red-300 transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Admin Workspace Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-6 flex flex-col md:flex-row gap-6">
        {/* Tab Sidebar */}
        <aside aria-label="Admin Navigation" className="w-full md:w-64 flex flex-row md:flex-col gap-1.5 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0">
          <button
            type="button"
            onClick={() => setActiveTab("hero")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition text-left ${
              activeTab === "hero"
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30"
                : "bg-[#07031e]/70 border border-[#7042f844] text-gray-300 hover:bg-[#07031e] hover:border-purple-500"
            }`}
          >
            <span className="text-base">🚀</span>
            <span>Hero & Profile</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("about")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition text-left ${
              activeTab === "about"
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30"
                : "bg-[#07031e]/70 border border-[#7042f844] text-gray-300 hover:bg-[#07031e] hover:border-purple-500"
            }`}
          >
            <span className="text-base">👤</span>
            <span>About & Self Intro</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("certifications")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition text-left ${
              activeTab === "certifications"
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30"
                : "bg-[#07031e]/70 border border-[#7042f844] text-gray-300 hover:bg-[#07031e] hover:border-purple-500"
            }`}
          >
            <span className="text-base">🎓</span>
            <span>Certifications ({content.certifications?.items?.length || 0})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("projects")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition text-left ${
              activeTab === "projects"
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30"
                : "bg-[#07031e]/70 border border-[#7042f844] text-gray-300 hover:bg-[#07031e] hover:border-purple-500"
            }`}
          >
            <span className="text-base">💼</span>
            <span>Projects ({content.projects.items.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("skills")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition text-left ${
              activeTab === "skills"
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30"
                : "bg-[#07031e]/70 border border-[#7042f844] text-gray-300 hover:bg-[#07031e] hover:border-purple-500"
            }`}
          >
            <span className="text-base">⚡</span>
            <span>Skills ({content.skills.items.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("encryption")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition text-left ${
              activeTab === "encryption"
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30"
                : "bg-[#07031e]/70 border border-[#7042f844] text-gray-300 hover:bg-[#07031e] hover:border-purple-500"
            }`}
          >
            <span className="text-base">🔐</span>
            <span>Encryption Section</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("footer")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition text-left ${
              activeTab === "footer"
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30"
                : "bg-[#07031e]/70 border border-[#7042f844] text-gray-300 hover:bg-[#07031e] hover:border-purple-500"
            }`}
          >
            <span className="text-base">🌐</span>
            <span>Socials & Footer</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("api")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition text-left ${
              activeTab === "api"
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30"
                : "bg-[#07031e]/70 border border-[#7042f844] text-gray-300 hover:bg-[#07031e] hover:border-purple-500"
            }`}
          >
            <span className="text-base">⚙️</span>
            <span>Firebase & ImgBB API</span>
          </button>

          <hr className="my-3 border-purple-950" />

          {/* Backup / Export quick links */}
          <div className="flex flex-col gap-1.5 text-xs">
            <button
              type="button"
              onClick={handleExport}
              className="px-3 py-2 rounded-lg bg-[#030014] border border-[#7042f833] hover:border-purple-400 text-gray-300 hover:text-white transition text-left flex items-center justify-between"
            >
              <span>Export JSON Backup</span>
              <span>📥</span>
            </button>

            <label className="px-3 py-2 rounded-lg bg-[#030014] border border-[#7042f833] hover:border-purple-400 text-gray-300 hover:text-white transition text-left flex items-center justify-between cursor-pointer">
              <span>Import JSON Backup</span>
              <span>📤</span>
              <input
                type="file"
                accept=".json"
                className="hidden"
                onChange={handleImport}
              />
            </label>

            <button
              type="button"
              onClick={() => {
                if (confirm("Reset website content to original factory defaults?")) {
                  resetToDefaults();
                  alert("Reset complete!");
                }
              }}
              className="px-3 py-2 rounded-lg bg-red-950/20 border border-red-900/30 hover:border-red-600 text-red-400 hover:text-red-300 transition text-left flex items-center justify-between mt-1"
            >
              <span>Reset to Defaults</span>
              <span>⚠️</span>
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <section aria-label="Admin Content Area" className="flex-1 bg-[#07031e]/80 border border-[#7042f88b] rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-2xl shadow-purple-950/50 min-h-[600px]">
          {/* TAB 1: HERO & PROFILE */}
          {activeTab === "hero" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-[#7042f844] pb-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>🚀</span>
                  <span>Hero & Personal Profile</span>
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Customize the introductory hero section, your name, titles, and call-to-action buttons.
                </p>
              </div>

              {/* TOP INTRO SECTION SETTINGS */}
              <div className="p-5 rounded-2xl bg-[#030014]/70 border border-[#7042f866] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                    <span>✨</span>
                    <span>Top Introduction Section (Profile & Portrait)</span>
                  </h3>

                  {/* 1-Click Quick Presets */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] text-gray-400">Quick Test Presets:</span>
                    <button
                      type="button"
                      onClick={() => {
                        updateTopIntro({
                          greetingPrefix: "Hello, I'm",
                          name: "Syam",
                          highlightedRole1: "Full Stack Engineer",
                          highlightedRole2: "3D Developer",
                          descriptionSuffix: "crafting next-generation cloud web applications and interactive Three.js experiences.",
                          ctaText: "Get in Touch! 🚀",
                        });
                        alert("Preset applied! Check Preview Site to see changes.");
                      }}
                      className="px-2.5 py-1 rounded-lg bg-purple-950/70 border border-purple-800 text-[11px] text-purple-200 hover:bg-purple-900 transition"
                    >
                      🚀 Full Stack
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateTopIntro({
                          greetingPrefix: "Hello, I'm",
                          name: "Syam",
                          highlightedRole1: "UI/UX Designer",
                          highlightedRole2: "Creative Developer",
                          descriptionSuffix: "building immersive and beautiful web applications through carefully crafted code.",
                          ctaText: "Say Hello! 👋",
                        });
                        alert("Preset applied! Check Preview Site to see changes.");
                      }}
                      className="px-2.5 py-1 rounded-lg bg-pink-950/70 border border-pink-800 text-[11px] text-pink-200 hover:bg-pink-900 transition"
                    >
                      🎨 UI/UX Designer
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Greeting Prefix
                    </label>
                    <input
                      type="text"
                      value={content.topIntro?.greetingPrefix || ""}
                      onChange={(e) => updateTopIntro({ greetingPrefix: e.target.value })}
                      placeholder="Hello, I'm"
                      className="w-full bg-[#07031e] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cyan-300 mb-1">
                      Name (Gradient Headline)
                    </label>
                    <input
                      type="text"
                      value={content.topIntro?.name || ""}
                      onChange={(e) => {
                        updateTopIntro({ name: e.target.value });
                        updateProfile({ name: e.target.value });
                      }}
                      placeholder="Syam"
                      className="w-full bg-[#07031e] border border-cyan-500 rounded-xl px-3.5 py-2 text-xs text-cyan-300 font-bold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-pink-300 mb-1">
                      Highlighted Role Badge 1
                    </label>
                    <input
                      type="text"
                      value={content.topIntro?.highlightedRole1 || ""}
                      onChange={(e) => updateTopIntro({ highlightedRole1: e.target.value })}
                      placeholder="UI/UX Designer"
                      className="w-full bg-[#07031e] border border-pink-500/60 rounded-xl px-3.5 py-2 text-xs text-pink-200 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-purple-300 mb-1">
                      Highlighted Role Badge 2
                    </label>
                    <input
                      type="text"
                      value={content.topIntro?.highlightedRole2 || ""}
                      onChange={(e) => updateTopIntro({ highlightedRole2: e.target.value })}
                      placeholder="Developer"
                      className="w-full bg-[#07031e] border border-purple-500/60 rounded-xl px-3.5 py-2 text-xs text-purple-200 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Introduction Description Suffix
                  </label>
                  <textarea
                    rows={2}
                    value={content.topIntro?.descriptionSuffix || ""}
                    onChange={(e) => updateTopIntro({ descriptionSuffix: e.target.value })}
                    placeholder="based in London, England. I strives to build immersive and beautiful web applications..."
                    className="w-full bg-[#07031e] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      CTA Button Text
                    </label>
                    <input
                      type="text"
                      value={content.topIntro?.ctaText || ""}
                      onChange={(e) => updateTopIntro({ ctaText: e.target.value })}
                      placeholder="Say Hello!"
                      className="w-full bg-[#07031e] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      CTA Button Link
                    </label>
                    <input
                      type="text"
                      value={content.topIntro?.ctaLink || ""}
                      onChange={(e) => updateTopIntro({ ctaLink: e.target.value })}
                      placeholder="mailto:syam@example.com"
                      className="w-full bg-[#07031e] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                    />
                  </div>
                </div>

                {/* Portrait Card Image Uploader */}
                <ImageUploader
                  label="Portrait Card Image (Right Column)"
                  value={content.topIntro?.portraitImage || "/1786120133502.jpeg"}
                  onChange={(url) => updateTopIntro({ portraitImage: url })}
                  helperText="Upload your custom portrait photo or choose a preset"
                  aspectRatio="square"
                  presetImages={["/1786120133502.jpeg", "/hero-bg.svg", "/logo.png"]}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Your Name / Brand
                  </label>
                  <input
                    type="text"
                    value={content.profile.name}
                    onChange={(e) => updateProfile({ name: e.target.value })}
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Professional Role / Title
                  </label>
                  <input
                    type="text"
                    value={content.profile.title}
                    onChange={(e) => updateProfile({ title: e.target.value })}
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Hero Badge Text (3D Banner)
                  </label>
                  <input
                    type="text"
                    value={content.hero.badgeText}
                    onChange={(e) => updateHero({ badgeText: e.target.value })}
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={content.profile.email}
                    onChange={(e) => updateProfile({ email: e.target.value })}
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              {/* Big Headline Construction */}
              <div className="p-4 rounded-xl bg-[#030014]/70 border border-[#7042f855] space-y-4">
                <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider">
                  Main Hero Heading Construction
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">Prefix Text</label>
                    <input
                      type="text"
                      value={content.hero.titlePrefix}
                      onChange={(e) => updateHero({ titlePrefix: e.target.value })}
                      placeholder="e.g. Providing"
                      className="w-full bg-[#07031e] border border-[#7042f866] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-purple-400 font-semibold mb-1">
                      Gradient Highlighted Text
                    </label>
                    <input
                      type="text"
                      value={content.hero.titleGradient}
                      onChange={(e) => updateHero({ titleGradient: e.target.value })}
                      placeholder="e.g. the best"
                      className="w-full bg-[#07031e] border border-purple-500 rounded-lg px-3 py-2 text-xs text-purple-300 font-semibold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">Suffix Text</label>
                    <input
                      type="text"
                      value={content.hero.titleSuffix}
                      onChange={(e) => updateHero({ titleSuffix: e.target.value })}
                      placeholder="e.g. project experience."
                      className="w-full bg-[#07031e] border border-[#7042f866] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                    />
                  </div>
                </div>
                {/* Live Headline Preview */}
                <div className="pt-2 text-sm text-gray-300">
                  <span className="text-gray-400 text-xs">Preview: </span>
                  <span className="font-bold text-white">{content.hero.titlePrefix} </span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 font-bold">
                    {content.hero.titleGradient}{" "}
                  </span>
                  <span className="font-bold text-white">{content.hero.titleSuffix}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                  Hero Subtitle / Description
                </label>
                <textarea
                  rows={3}
                  value={content.hero.description}
                  onChange={(e) => updateHero({ description: e.target.value })}
                  className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    CTA Button Text
                  </label>
                  <input
                    type="text"
                    value={content.hero.buttonText}
                    onChange={(e) => updateHero({ buttonText: e.target.value })}
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    CTA Button Link / Anchor
                  </label>
                  <input
                    type="text"
                    value={content.hero.buttonLink}
                    onChange={(e) => updateHero({ buttonLink: e.target.value })}
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              {/* Hero Image Picker with ImgBB Integration */}
              <div className="pt-2">
                <ImageUploader
                  label="Hero Banner / Illustration Image"
                  value={content.hero.image}
                  onChange={(url) => updateHero({ image: url })}
                  helperText="Upload custom hero illustration or choose a preset"
                />
              </div>
            </div>
          )}

          {/* TAB: ABOUT ME & SELF INTRO */}
          {activeTab === "about" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-[#7042f844] pb-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>👤</span>
                  <span>Self Introduction & Glassmorphic About Section</span>
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Customize the glassmorphic self-introduction, personal bio, experience stats, and feature highlights.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Section Badge
                  </label>
                  <input
                    type="text"
                    value={content.aboutMe?.badge || ""}
                    onChange={(e) => updateAboutMe({ badge: e.target.value })}
                    placeholder="About Me & Introduction"
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Greeting Headline
                  </label>
                  <input
                    type="text"
                    value={content.aboutMe?.greeting || ""}
                    onChange={(e) => updateAboutMe({ greeting: e.target.value })}
                    placeholder="Hello, I'm Syam 👋"
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                  Sub-Headline / Role Description
                </label>
                <input
                  type="text"
                  value={content.aboutMe?.role || ""}
                  onChange={(e) => updateAboutMe({ role: e.target.value })}
                  placeholder="Full Stack Software Engineer & 3D Interactive Web Creator"
                  className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Bio Paragraph 1 (Background & Passion)
                  </label>
                  <textarea
                    rows={4}
                    value={content.aboutMe?.bioParagraph1 || ""}
                    onChange={(e) => updateAboutMe({ bioParagraph1: e.target.value })}
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Bio Paragraph 2 (Specialties & Philosophy)
                  </label>
                  <textarea
                    rows={4}
                    value={content.aboutMe?.bioParagraph2 || ""}
                    onChange={(e) => updateAboutMe({ bioParagraph2: e.target.value })}
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              {/* Stats Editor */}
              <div className="p-4 rounded-xl bg-[#030014]/70 border border-[#7042f855] space-y-3">
                <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider">
                  Glassmorphic Stats Counters (4 Cards)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {(content.aboutMe?.stats || []).map((stat, idx) => (
                    <div key={idx} className="p-3 bg-[#07031e] border border-purple-900/60 rounded-xl space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={stat.icon || ""}
                          onChange={(e) => {
                            const newStats = [...(content.aboutMe?.stats || [])];
                            newStats[idx] = { ...newStats[idx], icon: e.target.value };
                            updateAboutMe({ stats: newStats });
                          }}
                          placeholder="🚀"
                          className="w-12 text-center bg-[#030014] border border-[#7042f844] rounded-lg px-1 py-1 text-xs text-white"
                          title="Emoji / Icon"
                        />
                        <input
                          type="text"
                          value={stat.value}
                          onChange={(e) => {
                            const newStats = [...(content.aboutMe?.stats || [])];
                            newStats[idx] = { ...newStats[idx], value: e.target.value };
                            updateAboutMe({ stats: newStats });
                          }}
                          placeholder="5+"
                          className="flex-1 bg-[#030014] border border-[#7042f844] rounded-lg px-2 py-1 text-xs text-white font-bold"
                        />
                      </div>
                      <input
                        type="text"
                        value={stat.label}
                        onChange={(e) => {
                          const newStats = [...(content.aboutMe?.stats || [])];
                          newStats[idx] = { ...newStats[idx], label: e.target.value };
                          updateAboutMe({ stats: newStats });
                        }}
                        placeholder="Years Experience"
                        className="w-full bg-[#030014] border border-[#7042f844] rounded-lg px-2 py-1 text-[11px] text-gray-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: CERTIFICATIONS MANAGER */}
          {activeTab === "certifications" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#7042f844] pb-4">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <span>🎓</span>
                    <span>Certifications & Verified Credentials Manager</span>
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Manage your verified professional licenses, certifications, credentials, verification links, and badges.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setNewCert({
                        title: "",
                        issuer: "",
                        issueDate: "2024",
                        credentialId: "",
                        credentialUrl: "https://example.com",
                        image: "/projects/project-1.png",
                        skills: ["React", "TypeScript", "Next.js"],
                        badgeColor: "from-blue-600 to-indigo-600",
                      });
                      setCertSkillsInput("React, TypeScript, Next.js");
                      setIsNewCertModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white text-xs font-semibold shadow-md shadow-purple-600/30 flex items-center gap-1.5"
                  >
                    <span>+ Add New Certification</span>
                  </button>
                </div>
              </div>

              {/* Section Header Settings */}
              <div className="p-4 rounded-2xl bg-[#030014]/60 border border-[#7042f833] space-y-4">
                <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider">
                  Section Header & Badge
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-300 mb-1">
                      Title Prefix
                    </label>
                    <input
                      type="text"
                      value={content.certifications?.titlePrefix || "Licenses &"}
                      onChange={(e) => updateCertificationsSection({ titlePrefix: e.target.value })}
                      className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-300 mb-1">
                      Title Gradient Highlight
                    </label>
                    <input
                      type="text"
                      value={content.certifications?.titleGradient || "Certifications"}
                      onChange={(e) => updateCertificationsSection({ titleGradient: e.target.value })}
                      className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-300 mb-1">
                      Section Badge Text
                    </label>
                    <input
                      type="text"
                      value={content.certifications?.badgeText || "Verified Credentials"}
                      onChange={(e) => updateCertificationsSection({ badgeText: e.target.value })}
                      className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-300 mb-1">
                    Section Subtitle
                  </label>
                  <input
                    type="text"
                    value={content.certifications?.subtitle || "Professional certifications and technical skill specializations"}
                    onChange={(e) => updateCertificationsSection({ subtitle: e.target.value })}
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              {/* Quick Presets */}
              <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-900/40">
                <p className="text-[11px] font-semibold text-purple-300 mb-2">
                  ⚡ Quick Add Presets:
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      addCertification({
                        title: "Meta Certified React Native Specialist",
                        issuer: "Meta (Facebook)",
                        issueDate: "2024",
                        credentialId: "META-RN-99201",
                        credentialUrl: "https://coursera.org",
                        image: "/projects/project-1.png",
                        skills: ["React Native", "Expo", "Mobile Architecture", "Redux"],
                        badgeColor: "from-blue-600 to-indigo-600",
                      });
                      setSaveStatus("✨ Added Meta React Native Certification");
                      setTimeout(() => setSaveStatus(null), 3000);
                    }}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-blue-900/50 hover:bg-blue-800 text-blue-200 border border-blue-700/50 transition"
                  >
                    + Meta React Native
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      addCertification({
                        title: "Google Professional Cloud Architect",
                        issuer: "Google Cloud",
                        issueDate: "2024",
                        credentialId: "GCP-PCA-88301",
                        credentialUrl: "https://cloud.google.com/certification",
                        image: "/projects/project-2.png",
                        skills: ["GCP", "Kubernetes", "Microservices", "Cloud Security"],
                        badgeColor: "from-emerald-600 to-teal-600",
                      });
                      setSaveStatus("✨ Added Google Cloud Architect");
                      setTimeout(() => setSaveStatus(null), 3000);
                    }}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-emerald-900/50 hover:bg-emerald-800 text-emerald-200 border border-emerald-700/50 transition"
                  >
                    + Google Cloud Architect
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      addCertification({
                        title: "Harvard CS50: Computer Science & Web Engineering",
                        issuer: "Harvard University (edX)",
                        issueDate: "2023",
                        credentialId: "CS50X-CERT-4412",
                        credentialUrl: "https://cs50.harvard.edu",
                        image: "/projects/project-3.png",
                        skills: ["C", "Python", "SQL", "Algorithms", "Data Structures"],
                        badgeColor: "from-red-600 to-rose-600",
                      });
                      setSaveStatus("✨ Added Harvard CS50 Certification");
                      setTimeout(() => setSaveStatus(null), 3000);
                    }}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-rose-900/50 hover:bg-rose-800 text-rose-200 border border-rose-700/50 transition"
                  >
                    + Harvard CS50
                  </button>
                </div>
              </div>

              {/* Certifications Grid List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {(content.certifications?.items || []).map((cert, idx) => (
                  <div
                    key={cert.id || idx}
                    className="bg-[#030014]/90 border border-[#7042f866] hover:border-purple-400 rounded-2xl p-5 shadow-lg transition-all duration-200 flex flex-col justify-between group relative"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 font-semibold">
                            ✓ Verified
                          </span>
                          <span className="text-xs text-gray-400 font-mono">
                            {cert.issueDate || "2024"}
                          </span>
                        </div>
                        <h3 className="font-bold text-base text-white group-hover:text-purple-300 transition">
                          {cert.title}
                        </h3>
                        <p className="text-xs text-purple-300 font-semibold mt-0.5 flex items-center gap-1">
                          <span>🏛️</span>
                          <span>{cert.issuer}</span>
                        </p>
                      </div>

                      <div className="flex gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCert(cert);
                            setCertSkillsInput((cert.skills || []).join(", "));
                          }}
                          className="px-2.5 py-1 bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-semibold rounded-lg transition shadow flex items-center gap-1"
                        >
                          <span>Edit</span> ✏️
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteCertification(cert.id || idx);
                            setSaveStatus(`🗑️ Deleted certificate "${cert.title}"`);
                            setTimeout(() => setSaveStatus(null), 3500);
                          }}
                          className="px-2.5 py-1 bg-red-600 hover:bg-red-500 text-white text-[11px] font-semibold rounded-lg transition shadow flex items-center gap-1"
                          title="Delete this certificate"
                        >
                          <span>Delete</span> 🗑️
                        </button>
                      </div>
                    </div>

                    {/* Certificate PNG Thumbnail */}
                    <div className="relative h-28 w-full bg-black/60 rounded-xl overflow-hidden mb-3 border border-purple-950 flex items-center justify-center p-1">
                      {cert.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={cert.image}
                          alt={cert.title}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <span className="text-gray-500 text-xs flex items-center gap-1">
                          <span>📜</span> No PNG certificate image
                        </span>
                      )}
                    </div>

                    {cert.credentialId && (
                      <div className="text-[11px] font-mono text-gray-400 bg-black/40 px-2.5 py-1 rounded-md mb-3 border border-purple-950 inline-block">
                        Credential ID: <span className="text-gray-300">{cert.credentialId}</span>
                      </div>
                    )}

                    {cert.skills && cert.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {cert.skills.map((s, i) => (
                          <span
                            key={i}
                            className="text-[10px] px-2 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-800/40"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-3 border-t border-purple-950 flex items-center justify-between text-xs">
                      <a
                        href={cert.credentialUrl || "#"}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
                      >
                        <span>Verification Link</span> ↗
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* MODAL: ADD NEW CERTIFICATION */}
              {isNewCertModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                  <div className="bg-[#0b0326] border border-[#7042f8] rounded-2xl w-full max-w-xl p-6 shadow-2xl space-y-4 my-8 max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between border-b border-[#7042f844] pb-3">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <span>🎓</span>
                        <span>Add New Certification & PNG</span>
                      </h3>
                      <button
                        type="button"
                        onClick={() => setIsNewCertModalOpen(false)}
                        className="text-gray-400 hover:text-white text-lg font-bold"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1">
                          Certificate / Credential Title *
                        </label>
                        <input
                          type="text"
                          value={newCert.title}
                          onChange={(e) => setNewCert({ ...newCert, title: e.target.value })}
                          placeholder="e.g. AWS Certified Solutions Architect"
                          className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-gray-300 mb-1">
                            Issuing Organization *
                          </label>
                          <input
                            type="text"
                            value={newCert.issuer}
                            onChange={(e) => setNewCert({ ...newCert, issuer: e.target.value })}
                            placeholder="e.g. Amazon Web Services (AWS)"
                            className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-300 mb-1">
                            Issue Year / Date
                          </label>
                          <input
                            type="text"
                            value={newCert.issueDate}
                            onChange={(e) => setNewCert({ ...newCert, issueDate: e.target.value })}
                            placeholder="e.g. 2024"
                            className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1">
                          Verification URL / Link
                        </label>
                        <input
                          type="text"
                          value={newCert.credentialUrl || ""}
                          onChange={(e) => setNewCert({ ...newCert, credentialUrl: e.target.value })}
                          placeholder="https://coursera.org/verify/..."
                          className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white"
                        />
                      </div>

                      {/* Credential ID Checkbox Toggle */}
                      <div className="p-3 rounded-xl bg-[#030014]/90 border border-[#7042f844] space-y-2">
                        <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-gray-200">
                          <input
                            type="checkbox"
                            checked={newCert.hasCredentialId || false}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              setNewCert({
                                ...newCert,
                                hasCredentialId: checked,
                                credentialId: checked ? newCert.credentialId || "CERT-ID-1234" : "",
                              });
                            }}
                            className="w-4 h-4 rounded text-purple-600 bg-gray-900 border-gray-700 focus:ring-purple-500 cursor-pointer"
                          />
                          <span>☑️ Include Credential ID / Serial Number (Optional)</span>
                        </label>

                        {newCert.hasCredentialId && (
                          <div className="pt-2 animate-in fade-in duration-200">
                            <label className="block text-[11px] font-semibold text-gray-300 mb-1">
                              Credential ID / Serial
                            </label>
                            <input
                              type="text"
                              value={newCert.credentialId || ""}
                              onChange={(e) => setNewCert({ ...newCert, credentialId: e.target.value })}
                              placeholder="e.g. AWS-SAA-9982"
                              className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white"
                            />
                          </div>
                        )}
                      </div>

                      {/* Certificate PNG File Uploader */}
                      <div>
                        <ImageUploader
                          label="Certificate PNG / Image"
                          value={newCert.image}
                          onChange={(url) => setNewCert({ ...newCert, image: url })}
                          helperText="Upload PNG file of your certificate or choose a preset"
                          aspectRatio="landscape"
                          presetImages={["/projects/project-1.png", "/projects/project-2.png", "/projects/project-3.png", "/1786120133502.jpeg"]}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1">
                          Skills / Topics Covered (comma-separated)
                        </label>
                        <input
                          type="text"
                          value={certSkillsInput}
                          onChange={(e) => setCertSkillsInput(e.target.value)}
                          placeholder="React, Next.js, Cloud Architecture, TypeScript"
                          className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-3 border-t border-[#7042f844]">
                      <button
                        type="button"
                        onClick={() => setIsNewCertModalOpen(false)}
                        className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!newCert.title.trim()) {
                            alert("Please provide a title");
                            return;
                          }
                          const skillsArray = certSkillsInput
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean);

                          addCertification({
                            ...newCert,
                            skills: skillsArray,
                          });
                          setIsNewCertModalOpen(false);
                          setSaveStatus("✨ New certification added!");
                          setTimeout(() => setSaveStatus(null), 3000);
                        }}
                        className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white text-xs font-bold shadow-md shadow-purple-600/40"
                      >
                        Add Certification
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* MODAL: EDIT CERTIFICATION */}
              {editingCert && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                  <div className="bg-[#0b0326] border border-[#7042f8] rounded-2xl w-full max-w-xl p-6 shadow-2xl space-y-4 my-8 max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between border-b border-[#7042f844] pb-3">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <span>✏️</span>
                        <span>Edit Certification & PNG</span>
                      </h3>
                      <button
                        type="button"
                        onClick={() => setEditingCert(null)}
                        className="text-gray-400 hover:text-white text-lg font-bold"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1">
                          Certificate Title *
                        </label>
                        <input
                          type="text"
                          value={editingCert.title}
                          onChange={(e) => setEditingCert({ ...editingCert, title: e.target.value })}
                          className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-gray-300 mb-1">
                            Issuing Organization
                          </label>
                          <input
                            type="text"
                            value={editingCert.issuer}
                            onChange={(e) => setEditingCert({ ...editingCert, issuer: e.target.value })}
                            className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-300 mb-1">
                            Issue Year / Date
                          </label>
                          <input
                            type="text"
                            value={editingCert.issueDate}
                            onChange={(e) => setEditingCert({ ...editingCert, issueDate: e.target.value })}
                            className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1">
                          Verification URL
                        </label>
                        <input
                          type="text"
                          value={editingCert.credentialUrl || ""}
                          onChange={(e) => setEditingCert({ ...editingCert, credentialUrl: e.target.value })}
                          className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white"
                        />
                      </div>

                      {/* Credential ID Checkbox Toggle */}
                      <div className="p-3 rounded-xl bg-[#030014]/90 border border-[#7042f844] space-y-2">
                        <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-gray-200">
                          <input
                            type="checkbox"
                            checked={editingCert.hasCredentialId !== false && Boolean(editingCert.credentialId && editingCert.credentialId.trim())}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              setEditingCert({
                                ...editingCert,
                                hasCredentialId: checked,
                                credentialId: checked ? editingCert.credentialId || "CERT-ID-1234" : "",
                              });
                            }}
                            className="w-4 h-4 rounded text-purple-600 bg-gray-900 border-gray-700 focus:ring-purple-500 cursor-pointer"
                          />
                          <span>☑️ Include Credential ID / Serial Number (Optional)</span>
                        </label>

                        {(editingCert.hasCredentialId !== false && Boolean(editingCert.credentialId && editingCert.credentialId.trim())) && (
                          <div className="pt-2 animate-in fade-in duration-200">
                            <label className="block text-[11px] font-semibold text-gray-300 mb-1">
                              Credential ID / Serial
                            </label>
                            <input
                              type="text"
                              value={editingCert.credentialId || ""}
                              onChange={(e) => setEditingCert({ ...editingCert, credentialId: e.target.value })}
                              placeholder="e.g. AWS-SAA-9982"
                              className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white"
                            />
                          </div>
                        )}
                      </div>

                      {/* Certificate PNG File Uploader in Edit modal */}
                      <div>
                        <ImageUploader
                          label="Certificate PNG / Image"
                          value={editingCert.image}
                          onChange={(url) => setEditingCert({ ...editingCert, image: url })}
                          helperText="Upload PNG file of your certificate or choose a preset"
                          aspectRatio="landscape"
                          presetImages={["/projects/project-1.png", "/projects/project-2.png", "/projects/project-3.png", "/1786120133502.jpeg"]}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1">
                          Skills (comma-separated)
                        </label>
                        <input
                          type="text"
                          value={certSkillsInput}
                          onChange={(e) => setCertSkillsInput(e.target.value)}
                          className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-3 border-t border-[#7042f844]">
                      <button
                        type="button"
                        onClick={() => setEditingCert(null)}
                        className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (editingCert) {
                            const skillsArray = certSkillsInput
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean);

                            updateCertification(editingCert.id, {
                              ...editingCert,
                              skills: skillsArray,
                            });
                            setEditingCert(null);
                            setSaveStatus("✨ Certification updated!");
                            setTimeout(() => setSaveStatus(null), 3000);
                          }
                        }}
                        className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white text-xs font-bold shadow-md shadow-purple-600/40"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PROJECTS MANAGER */}
          {activeTab === "projects" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#7042f844] pb-4">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <span>💼</span>
                    <span>Projects Manager</span>
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Add, edit, or remove portfolio projects, pictures, descriptions, live demos, and GitHub links.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setNewProject({
                      title: "",
                      description: "",
                      image: "/projects/project-1.png",
                      link: "https://example.com",
                      githubLink: "https://github.com",
                      tags: ["Next.js 14", "Tailwind CSS"],
                    });
                    setProjectTagsInput("Next.js 14, Tailwind CSS");
                    setIsNewProjectModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white text-xs font-semibold shadow-md shadow-purple-600/30 flex items-center gap-1.5"
                >
                  <span>+ Add New Project</span>
                </button>
              </div>

              {/* Projects Grid List */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {content.projects.items.map((project, idx) => (
                  <div
                    key={project.id || idx}
                    className="bg-[#030014]/90 border border-[#7042f866] hover:border-purple-400 rounded-xl overflow-hidden shadow-lg transition-all duration-200 flex flex-col group"
                  >
                    <div className="relative h-44 w-full bg-black/40 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute top-2 right-2 flex gap-1.5 z-10">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProject(project);
                            setProjectTagsInput((project.tags || []).join(", "));
                          }}
                          className="px-2.5 py-1 bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-semibold rounded-lg backdrop-blur-md transition shadow flex items-center gap-1"
                        >
                          <span>Edit</span> ✏️
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteProject(project.id || idx);
                            setSaveStatus(`🗑️ Deleted project "${project.title}"`);
                            setTimeout(() => setSaveStatus(null), 3500);
                          }}
                          className="px-2.5 py-1 bg-red-600 hover:bg-red-500 text-white text-[11px] font-semibold rounded-lg backdrop-blur-md transition shadow flex items-center gap-1"
                          title="Delete this project"
                        >
                          <span>Delete</span> 🗑️
                        </button>
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-sm text-white mb-1.5">
                          {project.title}
                        </h3>
                        <p className="text-xs text-gray-400 line-clamp-3 mb-3">
                          {project.description}
                        </p>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-purple-950">
                        {project.tags && project.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {project.tags.map((t, i) => (
                              <span
                                key={i}
                                className="text-[10px] px-1.5 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-800/40"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                        <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1">
                          <Link
                            href={project.link}
                            target="_blank"
                            className="text-cyan-400 hover:underline flex items-center gap-1"
                          >
                            <span>Live Demo</span> ↗
                          </Link>
                          {project.githubLink && (
                            <Link
                              href={project.githubLink}
                              target="_blank"
                              className="text-purple-300 hover:underline"
                            >
                              GitHub Code
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add / Edit Project Modal */}
              {(isNewProjectModalOpen || editingProject) && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                  <div
                    className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#07031e] border border-[#7042f88b] rounded-2xl p-6 shadow-2xl shadow-purple-950/80"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-[#7042f844] mb-4">
                      <h3 className="text-lg font-bold text-white">
                        {editingProject ? "Edit Project" : "Add New Project"}
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          setIsNewProjectModalOpen(false);
                          setEditingProject(null);
                        }}
                        className="text-gray-400 hover:text-white p-1"
                      >
                        ✕
                      </button>
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const tags = projectTagsInput
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean);

                        if (editingProject) {
                          updateProject(editingProject.id, {
                            title: editingProject.title,
                            description: editingProject.description,
                            image: editingProject.image,
                            link: editingProject.link,
                            githubLink: editingProject.githubLink,
                            tags,
                          });
                          setEditingProject(null);
                        } else {
                          addProject({
                            title: newProject.title,
                            description: newProject.description,
                            image: newProject.image,
                            link: newProject.link,
                            githubLink: newProject.githubLink,
                            tags,
                          });
                          setIsNewProjectModalOpen(false);
                        }
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1">
                          Project Title
                        </label>
                        <input
                          type="text"
                          required
                          value={editingProject ? editingProject.title : newProject.title}
                          onChange={(e) =>
                            editingProject
                              ? setEditingProject({ ...editingProject, title: e.target.value })
                              : setNewProject({ ...newProject, title: e.target.value })
                          }
                          placeholder="e.g. AI SaaS Platform"
                          className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1">
                          Project Description
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={editingProject ? editingProject.description : newProject.description}
                          onChange={(e) =>
                            editingProject
                              ? setEditingProject({ ...editingProject, description: e.target.value })
                              : setNewProject({ ...newProject, description: e.target.value })
                          }
                          placeholder="Detailed description of features and technologies..."
                          className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                        />
                      </div>

                      {/* Project Picture with ImgBB Integration */}
                      <ImageUploader
                        label="Project Screenshot / Picture"
                        value={editingProject ? editingProject.image : newProject.image}
                        onChange={(url) =>
                          editingProject
                            ? setEditingProject({ ...editingProject, image: url })
                            : setNewProject({ ...newProject, image: url })
                        }
                        helperText="Upload image with ImgBB Cloud or choose an existing project file"
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-gray-300 mb-1">
                            Live Demo URL
                          </label>
                          <input
                            type="text"
                            required
                            value={editingProject ? editingProject.link : newProject.link}
                            onChange={(e) =>
                              editingProject
                                ? setEditingProject({ ...editingProject, link: e.target.value })
                                : setNewProject({ ...newProject, link: e.target.value })
                            }
                            placeholder="https://my-app.vercel.app"
                            className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-300 mb-1">
                            GitHub Repository Link (optional)
                          </label>
                          <input
                            type="text"
                            value={editingProject ? editingProject.githubLink || "" : newProject.githubLink || ""}
                            onChange={(e) =>
                              editingProject
                                ? setEditingProject({ ...editingProject, githubLink: e.target.value })
                                : setNewProject({ ...newProject, githubLink: e.target.value })
                            }
                            placeholder="https://github.com/..."
                            className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1">
                          Tags / Tech Stack (comma separated)
                        </label>
                        <input
                          type="text"
                          value={projectTagsInput}
                          onChange={(e) => setProjectTagsInput(e.target.value)}
                          placeholder="e.g. Next.js 14, Tailwind, Three.js, PostgreSQL"
                          className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                        />
                      </div>

                      <div className="pt-3 flex justify-end gap-2 border-t border-[#7042f844]">
                        <button
                          type="button"
                          onClick={() => {
                            setIsNewProjectModalOpen(false);
                            setEditingProject(null);
                          }}
                          className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs text-gray-300"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 text-white text-xs font-semibold shadow-md shadow-purple-600/40"
                        >
                          {editingProject ? "Update Project" : "Add Project"}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SKILLS MANAGER */}
          {activeTab === "skills" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#7042f844] pb-4">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <span>⚡</span>
                    <span>Skills & Technologies Manager</span>
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Manage technologies, icon images, dimensions, and categories (Main, Frontend, Backend, Fullstack, Other).
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setNewSkill({
                      skill_name: "",
                      image: "react.png",
                      width: 80,
                      height: 80,
                      category: "main",
                    });
                    setIsNewSkillModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white text-xs font-semibold shadow-md shadow-purple-600/30 flex items-center gap-1.5"
                >
                  <span>+ Add New Skill</span>
                </button>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {["all", "main", "frontend", "backend", "fullstack", "other"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSkillCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition ${
                      skillCategoryFilter === cat
                        ? "bg-purple-600 text-white shadow"
                        : "bg-[#030014] text-gray-300 border border-[#7042f844] hover:border-purple-400"
                    }`}
                  >
                    {cat === "all" ? "All Categories" : cat}
                  </button>
                ))}
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {content.skills.items
                  .filter((s) => skillCategoryFilter === "all" || s.category === skillCategoryFilter)
                  .map((skill) => (
                    <div
                      key={skill.id}
                      className="bg-[#030014]/90 border border-[#7042f844] hover:border-purple-400 rounded-xl p-3 flex flex-col items-center justify-between text-center relative group transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          deleteSkill(skill.id);
                          setSaveStatus(`🗑️ Removed "${skill.skill_name}"`);
                          setTimeout(() => setSaveStatus(null), 3000);
                        }}
                        className="absolute top-1.5 right-1.5 opacity-90 group-hover:opacity-100 text-[11px] bg-red-600/90 hover:bg-red-500 text-white px-1.5 py-0.5 rounded-md transition shadow font-bold"
                        title={`Delete ${skill.skill_name}`}
                      >
                        ✕
                      </button>

                      <div className="h-14 w-14 flex items-center justify-center mb-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={skill.image.startsWith("http") || skill.image.startsWith("data:") ? skill.image : `/skills/${skill.image}`}
                          alt={skill.skill_name}
                          className="max-h-12 max-w-12 object-contain"
                        />
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-white">{skill.skill_name}</p>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-900 capitalize">
                          {skill.category}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>

              {/* Add Skill Modal */}
              {isNewSkillModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                  <div
                    className="relative w-full max-w-md bg-[#07031e] border border-[#7042f88b] rounded-2xl p-6 shadow-2xl shadow-purple-950/80"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-[#7042f844] mb-4">
                      <h3 className="text-lg font-bold text-white">Add New Skill</h3>
                      <button
                        type="button"
                        onClick={() => setIsNewSkillModalOpen(false)}
                        className="text-gray-400 hover:text-white p-1"
                      >
                        ✕
                      </button>
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        addSkill(newSkill);
                        setIsNewSkillModalOpen(false);
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1">
                          Skill Name
                        </label>
                        <input
                          type="text"
                          required
                          value={newSkill.skill_name}
                          onChange={(e) => setNewSkill({ ...newSkill, skill_name: e.target.value })}
                          placeholder="e.g. Next.js 15, Python, GraphQL"
                          className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1">
                          Category
                        </label>
                        <select
                          value={newSkill.category}
                          onChange={(e) =>
                            setNewSkill({
                              ...newSkill,
                              category: e.target.value as SkillItem["category"],
                            })
                          }
                          className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                        >
                          <option value="main">Main / General</option>
                          <option value="frontend">Frontend</option>
                          <option value="backend">Backend</option>
                          <option value="fullstack">Fullstack</option>
                          <option value="other">Other / DevOps</option>
                        </select>
                      </div>

                      <ImageUploader
                        label="Skill Icon / Image"
                        value={newSkill.image}
                        onChange={(url) => setNewSkill({ ...newSkill, image: url })}
                        helperText="Upload custom icon with ImgBB or select existing image"
                        aspectRatio="square"
                        presetImages={[
                          "react.png",
                          "next.png",
                          "ts.png",
                          "tailwind.png",
                          "node.png",
                          "mongodb.png",
                          "docker.png",
                          "postgresql.png",
                        ]}
                      />

                      <div className="pt-3 flex justify-end gap-2 border-t border-[#7042f844]">
                        <button
                          type="button"
                          onClick={() => setIsNewSkillModalOpen(false)}
                          className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs text-gray-300"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 text-white text-xs font-semibold shadow-md shadow-purple-600/40"
                        >
                          Save Skill
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: ENCRYPTION SECTION */}
          {activeTab === "encryption" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-[#7042f844] pb-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>🔐</span>
                  <span>Encryption & Performance Section</span>
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Customize the security headline, lock animations, and background video.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Title Prefix
                  </label>
                  <input
                    type="text"
                    value={content.encryption.titlePrefix}
                    onChange={(e) => updateEncryption({ titlePrefix: e.target.value })}
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-purple-400 mb-1">
                    Gradient Text
                  </label>
                  <input
                    type="text"
                    value={content.encryption.titleGradient}
                    onChange={(e) => updateEncryption({ titleGradient: e.target.value })}
                    className="w-full bg-[#030014] border border-purple-500 rounded-xl px-3.5 py-2 text-xs text-purple-300 font-semibold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Title Suffix
                  </label>
                  <input
                    type="text"
                    value={content.encryption.titleSuffix}
                    onChange={(e) => updateEncryption({ titleSuffix: e.target.value })}
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Badge Text
                  </label>
                  <input
                    type="text"
                    value={content.encryption.badgeText}
                    onChange={(e) => updateEncryption({ badgeText: e.target.value })}
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Subtitle / Security Pitch
                  </label>
                  <input
                    type="text"
                    value={content.encryption.subtitle}
                    onChange={(e) => updateEncryption({ subtitle: e.target.value })}
                    className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: SOCIALS & FOOTER */}
          {activeTab === "footer" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-[#7042f844] pb-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>🌐</span>
                  <span>Social Links & Footer Settings</span>
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Manage social media channels, links, and the footer copyright notice.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                  Footer Copyright Line
                </label>
                <input
                  type="text"
                  value={content.footer.copyrightText}
                  onChange={(e) => updateFooter({ copyrightText: e.target.value })}
                  className="w-full bg-[#030014] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-3">
                  Navbar & Header Social Links
                </h3>
                <div className="space-y-3">
                  {content.socials.map((social, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-[#030014]/60 border border-[#7042f844] rounded-xl items-center"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-purple-300 min-w-[80px]">
                          {social.name}
                        </span>
                      </div>
                      <input
                        type="text"
                        value={social.link}
                        onChange={(e) => {
                          const updated = [...content.socials];
                          updated[index] = { ...updated[index], link: e.target.value };
                          updateContent({ socials: updated });
                        }}
                        className="w-full bg-[#07031e] border border-[#7042f866] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-purple-400"
                        placeholder="https://..."
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: FIREBASE & IMGBB API INTEGRATION */}
          {activeTab === "api" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-[#7042f844] pb-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>⚙️</span>
                  <span>Cloud API Integrations (Firebase & ImgBB)</span>
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Connect your ImgBB API key to automatically host project pictures, and configure Firebase for multi-device sync.
                </p>
              </div>

              {/* IMGBB API SECTION */}
              <div className="p-5 rounded-xl bg-[#030014]/80 border border-[#7042f866] space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">📸</span>
                    <h3 className="text-sm font-bold text-white">ImgBB API Configuration</h3>
                  </div>
                  <span className="text-[11px] text-purple-300 bg-purple-950/60 border border-purple-800/60 px-2.5 py-0.5 rounded-full">
                    Free Hosting
                  </span>
                </div>

                <p className="text-xs text-gray-400">
                  Enter your ImgBB API key to host high-resolution project images on the cloud. Get your free key at{" "}
                  <a
                    href="https://api.imgbb.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-400 underline"
                  >
                    api.imgbb.com
                  </a>.
                </p>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="password"
                    value={content.apiConfig.imgbbApiKey}
                    onChange={(e) => updateApiConfig({ imgbbApiKey: e.target.value })}
                    placeholder="Enter ImgBB API Key (e.g. 7d8f9a2b...)"
                    className="flex-1 bg-[#07031e] border border-[#7042f88b] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                  <button
                    type="button"
                    onClick={handleTestImgBB}
                    disabled={isTestingImgBB}
                    className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    {isTestingImgBB ? (
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <span>Test ImgBB API</span>
                    )}
                  </button>
                </div>

                {imgbbTestStatus && (
                  <div
                    className={`p-3 rounded-lg text-xs ${
                      imgbbTestStatus.includes("successful")
                        ? "bg-emerald-950/60 border border-emerald-800/60 text-emerald-300"
                        : "bg-purple-950/60 border border-purple-800/60 text-purple-200"
                    }`}
                  >
                    {imgbbTestStatus}
                  </div>
                )}
              </div>

              {/* FIREBASE API SECTION */}
              <div className="p-5 rounded-xl bg-[#030014]/80 border border-[#7042f866] space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🔥</span>
                    <h3 className="text-sm font-bold text-white">Firebase API Configuration</h3>
                  </div>
                  <span className="text-[11px] text-cyan-300 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-0.5 rounded-full">
                    Realtime Cloud Database
                  </span>
                </div>

                <p className="text-xs text-gray-400">
                  Configure Firebase credentials to enable cross-device synchronization and realtime cloud persistence.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-gray-300 mb-1">API Key (apiKey)</label>
                    <input
                      type="password"
                      value={content.apiConfig.firebase.apiKey}
                      onChange={(e) =>
                        updateApiConfig({
                          firebase: { ...content.apiConfig.firebase, apiKey: e.target.value },
                        })
                      }
                      placeholder="AIzaSy..."
                      className="w-full bg-[#07031e] border border-[#7042f866] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-300 mb-1">Project ID (projectId)</label>
                    <input
                      type="text"
                      value={content.apiConfig.firebase.projectId}
                      onChange={(e) =>
                        updateApiConfig({
                          firebase: { ...content.apiConfig.firebase, projectId: e.target.value },
                        })
                      }
                      placeholder="space-portfolio-12345"
                      className="w-full bg-[#07031e] border border-[#7042f866] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-300 mb-1">Auth Domain (authDomain)</label>
                    <input
                      type="text"
                      value={content.apiConfig.firebase.authDomain}
                      onChange={(e) =>
                        updateApiConfig({
                          firebase: { ...content.apiConfig.firebase, authDomain: e.target.value },
                        })
                      }
                      placeholder="space-portfolio-12345.firebaseapp.com"
                      className="w-full bg-[#07031e] border border-[#7042f866] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-300 mb-1">Storage Bucket (storageBucket)</label>
                    <input
                      type="text"
                      value={content.apiConfig.firebase.storageBucket}
                      onChange={(e) =>
                        updateApiConfig({
                          firebase: { ...content.apiConfig.firebase, storageBucket: e.target.value },
                        })
                      }
                      placeholder="space-portfolio-12345.appspot.com"
                      className="w-full bg-[#07031e] border border-[#7042f866] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-300 mb-1">Messaging Sender ID</label>
                    <input
                      type="text"
                      value={content.apiConfig.firebase.messagingSenderId}
                      onChange={(e) =>
                        updateApiConfig({
                          firebase: { ...content.apiConfig.firebase, messagingSenderId: e.target.value },
                        })
                      }
                      placeholder="123456789012"
                      className="w-full bg-[#07031e] border border-[#7042f866] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-300 mb-1">App ID (appId)</label>
                    <input
                      type="text"
                      value={content.apiConfig.firebase.appId}
                      onChange={(e) =>
                        updateApiConfig({
                          firebase: { ...content.apiConfig.firebase, appId: e.target.value },
                        })
                      }
                      placeholder="1:123456789012:web:abcdef..."
                      className="w-full bg-[#07031e] border border-[#7042f866] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!content.apiConfig.firebase.apiKey || !content.apiConfig.firebase.projectId) {
                        alert("Please fill in at least API Key and Project ID first.");
                        return;
                      }
                      alert("Firebase credentials configured and ready for sync!");
                    }}
                    className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow transition"
                  >
                    Validate Firebase Config
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Floating Sticky Save & Publish Bar at Bottom */}
      <div className="sticky bottom-4 z-40 max-w-4xl mx-auto w-[92%] backdrop-blur-2xl bg-[#07031e]/95 border border-[#7042f8aa] shadow-[0_0_40px_rgba(112,66,248,0.4)] rounded-2xl px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-xs text-gray-300">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-semibold text-emerald-300">
            {saveStatus ? saveStatus : "Live Autosave Active • Changes Synced to Browser"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="px-4 py-2 rounded-xl bg-[#030014] border border-[#7042f888] hover:border-cyan-400 text-xs font-semibold text-gray-200 hover:text-white transition flex items-center gap-1.5"
          >
            <span>Preview Website</span>
            <span>↗</span>
          </Link>

          <button
            type="button"
            onClick={handleGlobalSave}
            disabled={isSaving}
            className="px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-xs font-bold shadow-lg shadow-purple-600/40 hover:scale-105 transition flex items-center gap-2 disabled:opacity-50"
          >
            <span>{isSaving ? "Saving..." : "💾 Save & Publish All Changes"}</span>
          </button>
        </div>
      </div>
    </main>
  );
}
