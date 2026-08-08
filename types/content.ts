export interface TopIntroData {
  greetingPrefix: string;
  name: string;
  descriptionPrefix: string;
  highlightedRole1: string;
  descriptionMiddle: string;
  highlightedRole2: string;
  descriptionSuffix: string;
  ctaText: string;
  ctaLink: string;
  portraitImage: string;
}

export interface HeroContentData {
  badgeText: string;
  titlePrefix: string;
  titleGradient: string;
  titleSuffix: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  image: string;
}

export interface AboutMeData {
  badge: string;
  greeting: string;
  name: string;
  role: string;
  bioParagraph1: string;
  bioParagraph2: string;
  stats: {
    label: string;
    value: string;
    icon?: string;
  }[];
  highlights: {
    title: string;
    description: string;
    icon: string;
  }[];
  contactEmail: string;
  location: string;
}

export interface ProfileData {
  name: string;
  title: string;
  logoText: string;
  logoImage: string;
  resumeUrl: string;
  email: string;
}

export interface SkillItem {
  id: string;
  skill_name: string;
  image: string;
  width: number;
  height: number;
  category: "main" | "frontend" | "backend" | "fullstack" | "other";
}

export interface SkillsSectionData {
  title: string;
  subtitle: string;
  badgeText: string;
  backgroundVideo: string;
  items: SkillItem[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  hasCredentialId?: boolean;
  credentialId?: string;
  credentialUrl?: string;
  image: string;
  skills?: string[];
  badgeColor?: string;
}

export interface CertificationsSectionData {
  titlePrefix: string;
  titleGradient: string;
  titleSuffix: string;
  badgeText: string;
  subtitle: string;
  items: CertificationItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  githubLink?: string;
  tags?: string[];
}

export interface ProjectsSectionData {
  titlePrefix: string;
  titleGradient: string;
  titleSuffix: string;
  items: ProjectItem[];
}

export interface EncryptionSectionData {
  titlePrefix: string;
  titleGradient: string;
  titleSuffix: string;
  badgeText: string;
  subtitle: string;
  lockTopImage: string;
  lockMainImage: string;
  backgroundVideo: string;
}

export interface SocialLinkItem {
  name: string;
  link: string;
  iconName: "Instagram" | "Facebook" | "Twitter" | "LinkedIn" | "GitHub" | "YouTube" | "Discord" | "Mail" | "Link";
}

export interface FooterColumnItem {
  title: string;
  links: {
    name: string;
    link: string;
    iconName?: string;
  }[];
}

export interface FooterSectionData {
  columns: FooterColumnItem[];
  copyrightText: string;
}

export interface ApiConfigData {
  imgbbApiKey: string;
  firebase: {
    apiKey: string;
    authDomain: string;
    projectId: string;
    storageBucket: string;
    messagingSenderId: string;
    appId: string;
    measurementId?: string;
    databaseUrl?: string;
  };
  storageMode: "local" | "firebase" | "hybrid";
}

export interface NavLinkItem {
  title: string;
  link: string;
}

export interface WebsiteContent {
  profile: ProfileData;
  topIntro: TopIntroData;
  hero: HeroContentData;
  aboutMe: AboutMeData;
  skills: SkillsSectionData;
  certifications: CertificationsSectionData;
  projects: ProjectsSectionData;
  encryption: EncryptionSectionData;
  footer: FooterSectionData;
  socials: SocialLinkItem[];
  navLinks: NavLinkItem[];
  apiConfig: ApiConfigData;
  sourceCodeLink: string;
  lastUpdated?: string;
}
