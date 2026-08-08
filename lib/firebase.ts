/**
 * Firebase Client Initialization, Analytics, and Firestore Sync Helper
 */
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore, doc, setDoc, getDoc } from "firebase/firestore";
import { getAnalytics, isSupported, Analytics } from "firebase/analytics";
import { WebsiteContent } from "@/types/content";

export const defaultFirebaseConfig = {
  apiKey: "AIzaSyDuo_5eIaWS77wdNA1zNHK1LdhvGOdjnUY",
  authDomain: "portfolio-53a1e.firebaseapp.com",
  projectId: "portfolio-53a1e",
  storageBucket: "portfolio-53a1e.firebasestorage.app",
  messagingSenderId: "359786739097",
  appId: "1:359786739097:web:807addc4cac9040c470f08",
  measurementId: "G-5YML3NN9C4",
};

export const firebaseConfig = defaultFirebaseConfig;

export interface FirebaseConfigParam {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
  measurementId?: string;
  databaseUrl?: string;
}

export function getFirebaseApp(config: FirebaseConfigParam = defaultFirebaseConfig): FirebaseApp {
  if (getApps().length > 0) {
    return getApp();
  }
  return initializeApp({
    ...defaultFirebaseConfig,
    ...config,
  });
}

// Global initialized instances
export const app = typeof window !== "undefined" ? getFirebaseApp() : undefined;

export function getFirebaseDb(config: FirebaseConfigParam = defaultFirebaseConfig): Firestore | null {
  try {
    const firebaseApp = getFirebaseApp(config);
    return getFirestore(firebaseApp);
  } catch (e) {
    console.warn("Could not initialize Firestore database:", e);
    return null;
  }
}

export const db = typeof window !== "undefined" && app ? getFirebaseDb() : null;

export async function getFirebaseAnalytics(config: FirebaseConfigParam = defaultFirebaseConfig): Promise<Analytics | null> {
  if (typeof window === "undefined") return null;
  try {
    const supported = await isSupported();
    if (supported) {
      const firebaseApp = getFirebaseApp(config);
      return getAnalytics(firebaseApp);
    }
    return null;
  } catch (e) {
    console.warn("Could not initialize Firebase Analytics:", e);
    return null;
  }
}

/**
 * Save website content to Firebase Firestore
 */
export async function saveContentToFirestore(
  content: WebsiteContent,
  config: FirebaseConfigParam = defaultFirebaseConfig
): Promise<{ success: boolean; error?: string }> {
  try {
    const firestoreDb = getFirebaseDb(config);
    if (!firestoreDb) {
      return { success: false, error: "Firebase Firestore database is not initialized." };
    }

    const docRef = doc(firestoreDb, "portfolio", "website_content");
    await setDoc(docRef, {
      ...content,
      updatedAt: new Date().toISOString(),
    });

    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error saving to Firestore database";
    return { success: false, error: message };
  }
}

/**
 * Load website content from Firebase Firestore
 */
export async function loadContentFromFirestore(
  config: FirebaseConfigParam = defaultFirebaseConfig
): Promise<{ success: boolean; data?: Partial<WebsiteContent>; error?: string }> {
  try {
    const firestoreDb = getFirebaseDb(config);
    if (!firestoreDb) {
      return { success: false, error: "Firebase Firestore database is not initialized." };
    }

    const docRef = doc(firestoreDb, "portfolio", "website_content");
    const snapshot = await getDoc(docRef);

    if (snapshot.exists()) {
      return { success: true, data: snapshot.data() as Partial<WebsiteContent> };
    } else {
      return { success: false, error: "No document found in Firestore database." };
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error loading from Firestore database";
    return { success: false, error: message };
  }
}

