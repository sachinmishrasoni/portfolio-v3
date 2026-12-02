
import {
    doc,
    getDoc,
    setDoc,
    serverTimestamp,
    Timestamp,
} from "firebase/firestore";

import { db } from "@/lib/firebase/client";

import type {
    AppearanceSettings,
    Settings,
} from "./appearance.types";

import type { ThemePreset } from "./themes/theme.types";

import { DEFAULT_APPEARANCE_SETTINGS } from "./appearance.constants";

// Collection names
const SETTINGS_COLLECTION = "settings";
const APPEARANCE_DOCUMENT = "appearance";
const THEME_COLLECTION = "theme-presets";

// Get Theme By ID
export const getActiveTheme = async (
    themeId: string
): Promise<ThemePreset | null> => {
    if (!themeId) return null;

    const themeRef = doc(
        db,
        THEME_COLLECTION,
        themeId
    );

    const snapshot = await getDoc(themeRef);

    if (!snapshot.exists()) return null;

    return {
        ...snapshot.data(),
        id: snapshot.id,
    } as ThemePreset;
};

// Map Firestore Document
const mapAppearanceSettings = (
    data: Record<string, unknown>
): Settings => {
    const storedAppearance =
        (data.appearance ?? {}) as Partial<AppearanceSettings>;

    return {
        appearance: {
            ...DEFAULT_APPEARANCE_SETTINGS,
            ...storedAppearance,
            activeTheme: null,
        },
        updatedAt:
            data.updatedAt instanceof Timestamp
                ? data.updatedAt.toDate()
                : undefined,
    };
};

// Get Appearance Settings With Selected Theme
export const getAppearanceSettings = async (): Promise<Settings> => {
    const settingsRef = doc(
        db,
        SETTINGS_COLLECTION,
        APPEARANCE_DOCUMENT
    );

    const snapshot = await getDoc(settingsRef);

    // Return default settings if document does not exist
    if (!snapshot.exists()) {
        return {
            appearance: DEFAULT_APPEARANCE_SETTINGS,
        };
    }

    const settings = mapAppearanceSettings(snapshot.data());

    // Fetch selected theme using activeThemeId
    const activeTheme = await getActiveTheme(
        settings.appearance.activeThemeId
    );

    return {
        ...settings,
        appearance: {
            ...settings.appearance,
            activeTheme,
        },
    };
};

// Save Appearance Settings
export const saveAppearanceSettings = async (
    data: AppearanceSettings
): Promise<void> => {
    const settingsRef = doc(
        db,
        SETTINGS_COLLECTION,
        APPEARANCE_DOCUMENT
    );

    // Persist only the theme ID, not the fetched theme object
    const appearanceData = {
        ...data,
        activeTheme: null,
    };

    await setDoc(
        settingsRef,
        {
            appearance: appearanceData,
            updatedAt: serverTimestamp(),
        },
        { merge: true }
    );
};
