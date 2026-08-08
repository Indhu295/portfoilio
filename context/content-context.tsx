"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { DEFAULT_WEBSITE_CONTENT } from "@/constants/default-content";
import {
  WebsiteContent,
  ProjectItem,
  SkillItem,
  CertificationItem,
  CertificationsSectionData,
  TopIntroData,
  HeroContentData,
  AboutMeData,
  ProfileData,
  EncryptionSectionData,
  FooterSectionData,
  SocialLinkItem,
  ApiConfigData,
} from "@/types/content";
import { uploadToImgBB, fileToDataUrl } from "@/lib/api-service";

interface ContentContextType {
  content: WebsiteContent;
  isLoaded: boolean;
  updateContent: (updater: Partial<WebsiteContent> | ((prev: WebsiteContent) => WebsiteContent)) => void;
  saveContent: () => Promise<{ success: boolean; message: string }>;
  resetToDefaults: () => void;
  exportContentJson: () => string;
  importContentJson: (jsonString: string) => { success: boolean; error?: string };
  
  // Specific Entity Helpers for easy CRUD
  updateProfile: (profile: Partial<ProfileData>) => void;
  updateTopIntro: (top: Partial<TopIntroData>) => void;
  updateHero: (hero: Partial<HeroContentData>) => void;
  updateAboutMe: (about: Partial<AboutMeData>) => void;
  updateCertificationsSection: (section: Partial<CertificationsSectionData>) => void;
  updateEncryption: (encryption: Partial<EncryptionSectionData>) => void;
  updateFooter: (footer: Partial<FooterSectionData>) => void;
  updateApiConfig: (config: Partial<ApiConfigData>) => void;
  
  // Certifications CRUD
  addCertification: (cert: Omit<CertificationItem, "id">) => void;
  updateCertification: (id: string, cert: Partial<CertificationItem>) => void;
  deleteCertification: (idOrIndex: string | number) => void;

  // Projects CRUD
  addProject: (project: Omit<ProjectItem, "id">) => void;
  updateProject: (id: string, project: Partial<ProjectItem>) => void;
  deleteProject: (idOrIndex: string | number) => void;
  
  // Skills CRUD
  addSkill: (skill: Omit<SkillItem, "id">) => void;
  updateSkill: (id: string, skill: Partial<SkillItem>) => void;
  deleteSkill: (idOrIndex: string | number) => void;
  
  // Image Upload helper
  uploadImage: (file: File) => Promise<{ success: boolean; url?: string; error?: string }>;
}

const CONTENT_STORAGE_KEY = "space_portfolio_custom_content_v2";

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<WebsiteContent>(DEFAULT_WEBSITE_CONTENT);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Helper to merge content safely
  const mergeContent = useCallback((incoming: Partial<WebsiteContent>): WebsiteContent => {
    return {
      ...DEFAULT_WEBSITE_CONTENT,
      ...incoming,
      profile: { ...DEFAULT_WEBSITE_CONTENT.profile, ...(incoming.profile || {}) },
      topIntro: { ...DEFAULT_WEBSITE_CONTENT.topIntro, ...(incoming.topIntro || {}) },
      hero: { ...DEFAULT_WEBSITE_CONTENT.hero, ...(incoming.hero || {}) },
      aboutMe: { ...DEFAULT_WEBSITE_CONTENT.aboutMe, ...(incoming.aboutMe || {}) },
      skills: {
        ...DEFAULT_WEBSITE_CONTENT.skills,
        ...(incoming.skills || {}),
        items: incoming.skills?.items || DEFAULT_WEBSITE_CONTENT.skills.items,
      },
      certifications: {
        ...DEFAULT_WEBSITE_CONTENT.certifications,
        ...(incoming.certifications || {}),
        items: incoming.certifications?.items || DEFAULT_WEBSITE_CONTENT.certifications.items,
      },
      projects: {
        ...DEFAULT_WEBSITE_CONTENT.projects,
        ...(incoming.projects || {}),
        items: incoming.projects?.items || DEFAULT_WEBSITE_CONTENT.projects.items,
      },
      encryption: { ...DEFAULT_WEBSITE_CONTENT.encryption, ...(incoming.encryption || {}) },
      footer: { ...DEFAULT_WEBSITE_CONTENT.footer, ...(incoming.footer || {}) },
      socials: incoming.socials || DEFAULT_WEBSITE_CONTENT.socials,
      navLinks: incoming.navLinks || DEFAULT_WEBSITE_CONTENT.navLinks,
      apiConfig: {
        ...DEFAULT_WEBSITE_CONTENT.apiConfig,
        ...(incoming.apiConfig || {}),
        firebase: {
          ...DEFAULT_WEBSITE_CONTENT.apiConfig.firebase,
          ...(incoming.apiConfig?.firebase || {}),
        },
      },
    };
  }, []);

  // 1. Load on mount from localStorage AND server API
  useEffect(() => {
    // Check localStorage first
    try {
      const stored = localStorage.getItem(CONTENT_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setContent(mergeContent(parsed));
      }
    } catch (e) {
      console.warn("Storage read error:", e);
    }

    // Also fetch latest published content from server API
    fetch("/api/content")
      .then((res) => (res.ok ? res.json() : null))
      .then((serverData) => {
        if (serverData && !serverData.error) {
          setContent((prev) => {
            // Merge server data with current state
            const merged = mergeContent({ ...serverData, ...prev });
            return merged;
          });
        }
      })
      .catch((err) => console.warn("Could not fetch server content:", err))
      .finally(() => setIsLoaded(true));

    // 2. Real-time cross-tab sync via storage events
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === CONTENT_STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          setContent(mergeContent(parsed));
        } catch {
          // ignore
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [mergeContent]);

  // Save to localStorage whenever content changes
  const saveToStorage = useCallback((updated: WebsiteContent) => {
    try {
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.warn("Could not save to localStorage:", err);
    }
  }, []);

  const updateContent = useCallback(
    (updater: Partial<WebsiteContent> | ((prev: WebsiteContent) => WebsiteContent)) => {
      setContent((prev) => {
        const next = typeof updater === "function" ? updater(prev) : { ...prev, ...updater };
        const merged = mergeContent(next);
        const withTimestamp = { ...merged, lastUpdated: new Date().toISOString() };
        saveToStorage(withTimestamp);
        return withTimestamp;
      });
    },
    [mergeContent, saveToStorage]
  );

  const saveContent = async (): Promise<{ success: boolean; message: string }> => {
    saveToStorage(content);
    let firebaseMsg = "";

    // Sync to Firebase if config present
    if (content.apiConfig?.firebase?.apiKey) {
      try {
        const { saveContentToFirestore } = await import("@/lib/firebase");
        const fbRes = await saveContentToFirestore(content, content.apiConfig.firebase);
        if (fbRes.success) {
          firebaseMsg = " & Synced to Firebase Cloud!";
        }
      } catch (fbErr) {
        console.warn("Firebase sync error:", fbErr);
      }
    }

    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (res.ok) {
        return { success: true, message: `All changes published and saved successfully${firebaseMsg}` };
      }
      return { success: true, message: `Changes saved locally${firebaseMsg}` };
    } catch {
      return { success: true, message: `Changes saved locally${firebaseMsg}` };
    }
  };

  const resetToDefaults = useCallback(() => {
    setContent(DEFAULT_WEBSITE_CONTENT);
    localStorage.removeItem(CONTENT_STORAGE_KEY);
    fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(DEFAULT_WEBSITE_CONTENT),
    }).catch(() => {});
  }, []);

  const exportContentJson = useCallback((): string => {
    return JSON.stringify(content, null, 2);
  }, [content]);

  const importContentJson = useCallback(
    (jsonString: string): { success: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(jsonString);
        if (!parsed.hero || !parsed.projects || !parsed.skills) {
          return { success: false, error: "Invalid JSON structure. Missing required sections." };
        }
        const merged = mergeContent(parsed);
        setContent(merged);
        saveToStorage(merged);
        fetch("/api/content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(merged),
        }).catch(() => {});
        return { success: true };
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "Invalid JSON file";
        return { success: false, error: msg };
      }
    },
    [mergeContent, saveToStorage]
  );

  // Section level updates
  const updateProfile = useCallback(
    (profile: Partial<ProfileData>) => {
      updateContent((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...profile },
      }));
    },
    [updateContent]
  );

  const updateTopIntro = useCallback(
    (top: Partial<TopIntroData>) => {
      updateContent((prev) => ({
        ...prev,
        topIntro: { ...prev.topIntro, ...top },
      }));
    },
    [updateContent]
  );

  const updateHero = useCallback(
    (hero: Partial<HeroContentData>) => {
      updateContent((prev) => ({
        ...prev,
        hero: { ...prev.hero, ...hero },
      }));
    },
    [updateContent]
  );

  const updateAboutMe = useCallback(
    (about: Partial<AboutMeData>) => {
      updateContent((prev) => ({
        ...prev,
        aboutMe: { ...prev.aboutMe, ...about },
      }));
    },
    [updateContent]
  );

  const updateEncryption = useCallback(
    (encryption: Partial<EncryptionSectionData>) => {
      updateContent((prev) => ({
        ...prev,
        encryption: { ...prev.encryption, ...encryption },
      }));
    },
    [updateContent]
  );

  const updateFooter = useCallback(
    (footer: Partial<FooterSectionData>) => {
      updateContent((prev) => ({
        ...prev,
        footer: { ...prev.footer, ...footer },
      }));
    },
    [updateContent]
  );

  const updateApiConfig = useCallback(
    (config: Partial<ApiConfigData>) => {
      updateContent((prev) => ({
        ...prev,
        apiConfig: {
          ...prev.apiConfig,
          ...config,
          firebase: { ...prev.apiConfig.firebase, ...(config.firebase || {}) },
        },
      }));
    },
    [updateContent]
  );

  // Projects CRUD
  const addProject = useCallback(
    (project: Omit<ProjectItem, "id">) => {
      const newProject: ProjectItem = {
        ...project,
        id: `p-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      };
      updateContent((prev) => ({
        ...prev,
        projects: {
          ...prev.projects,
          items: [newProject, ...prev.projects.items],
        },
      }));
    },
    [updateContent]
  );

  const updateProject = useCallback(
    (id: string, updatedFields: Partial<ProjectItem>) => {
      updateContent((prev) => ({
        ...prev,
        projects: {
          ...prev.projects,
          items: prev.projects.items.map((item) =>
            item.id === id ? { ...item, ...updatedFields } : item
          ),
        },
      }));
    },
    [updateContent]
  );

  const deleteProject = useCallback(
    (idOrIndex: string | number) => {
      updateContent((prev) => ({
        ...prev,
        projects: {
          ...prev.projects,
          items: prev.projects.items.filter((item, index) => {
            if (typeof idOrIndex === "number") return index !== idOrIndex;
            return item.id !== idOrIndex && String(index) !== idOrIndex;
          }),
        },
      }));
    },
    [updateContent]
  );

  // Skills CRUD
  const addSkill = useCallback(
    (skill: Omit<SkillItem, "id">) => {
      const newSkill: SkillItem = {
        ...skill,
        id: `s-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      };
      updateContent((prev) => ({
        ...prev,
        skills: {
          ...prev.skills,
          items: [...prev.skills.items, newSkill],
        },
      }));
    },
    [updateContent]
  );

  const updateSkill = useCallback(
    (id: string, updatedFields: Partial<SkillItem>) => {
      updateContent((prev) => ({
        ...prev,
        skills: {
          ...prev.skills,
          items: prev.skills.items.map((item, index) =>
            item.id === id || String(index) === id ? { ...item, ...updatedFields } : item
          ),
        },
      }));
    },
    [updateContent]
  );

  const deleteSkill = useCallback(
    (idOrIndex: string | number) => {
      updateContent((prev) => ({
        ...prev,
        skills: {
          ...prev.skills,
          items: prev.skills.items.filter((item, index) => {
            if (typeof idOrIndex === "number") return index !== idOrIndex;
            return item.id !== idOrIndex && String(index) !== idOrIndex;
          }),
        },
      }));
    },
    [updateContent]
  );

  // Image upload handler with ImgBB integration + DataURL fallback
  const uploadImage = async (file: File): Promise<{ success: boolean; url?: string; error?: string }> => {
    const apiKey = content.apiConfig.imgbbApiKey?.trim();
    if (apiKey) {
      const imgbbRes = await uploadToImgBB(file, apiKey);
      if (imgbbRes.success && imgbbRes.url) {
        return { success: true, url: imgbbRes.url };
      }
      console.warn("ImgBB upload failed, falling back to local data URL:", imgbbRes.error);
    }

    // Fallback to high quality data URL
    try {
      const dataUrl = await fileToDataUrl(file);
      return { success: true, url: dataUrl };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to convert file to data URL";
      return { success: false, error: msg };
    }
  };

  const updateCertificationsSection = useCallback(
    (section: Partial<CertificationsSectionData>) => {
      updateContent((prev) => ({
        ...prev,
        certifications: { ...prev.certifications, ...section },
      }));
    },
    [updateContent]
  );

  const addCertification = useCallback(
    (cert: Omit<CertificationItem, "id">) => {
      const newCert: CertificationItem = {
        ...cert,
        id: `cert-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      };
      updateContent((prev) => ({
        ...prev,
        certifications: {
          ...prev.certifications,
          items: [newCert, ...prev.certifications.items],
        },
      }));
    },
    [updateContent]
  );

  const updateCertification = useCallback(
    (id: string, updatedFields: Partial<CertificationItem>) => {
      updateContent((prev) => ({
        ...prev,
        certifications: {
          ...prev.certifications,
          items: prev.certifications.items.map((item, index) =>
            item.id === id || String(index) === id ? { ...item, ...updatedFields } : item
          ),
        },
      }));
    },
    [updateContent]
  );

  const deleteCertification = useCallback(
    (idOrIndex: string | number) => {
      updateContent((prev) => ({
        ...prev,
        certifications: {
          ...prev.certifications,
          items: prev.certifications.items.filter((item, index) => {
            if (typeof idOrIndex === "number") return index !== idOrIndex;
            return item.id !== idOrIndex && String(index) !== idOrIndex;
          }),
        },
      }));
    },
    [updateContent]
  );

  return (
    <ContentContext.Provider
      value={{
        content,
        isLoaded,
        updateContent,
        saveContent,
        resetToDefaults,
        exportContentJson,
        importContentJson,
        updateProfile,
        updateTopIntro,
        updateHero,
        updateAboutMe,
        updateCertificationsSection,
        updateEncryption,
        updateFooter,
        updateApiConfig,
        addCertification,
        updateCertification,
        deleteCertification,
        addProject,
        updateProject,
        deleteProject,
        addSkill,
        updateSkill,
        deleteSkill,
        uploadImage,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent must be used within a ContentProvider");
  }
  return context;
};
