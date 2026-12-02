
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
import { DEFAULT_APPEARANCE_SETTINGS } from "./appearance.constants";

const SETTINGS_COLLECTION = "settings";
const APPEARANCE_DOCUMENT = "appearance";

// Map Firestore document
const mapAppearanceSettings = (
    data: Record<string, unknown>
): Settings => ({
    appearance: data.appearance as AppearanceSettings,
    updatedAt:
        data.updatedAt instanceof Timestamp
            ? data.updatedAt.toDate()
            : undefined,
});

// Get Appearance Settings
export const getAppearanceSettings = async (): Promise<Settings | null> => {
    const docRef = doc(
        db,
        SETTINGS_COLLECTION,
        APPEARANCE_DOCUMENT
    );

    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) {
        return {
            appearance: DEFAULT_APPEARANCE_SETTINGS,
        };
    }

    return mapAppearanceSettings(snapshot.data());
};

// Save Appearance Settings
export const saveAppearanceSettings = async (
    data: AppearanceSettings
): Promise<void> => {
    const docRef = doc(
        db,
        SETTINGS_COLLECTION,
        APPEARANCE_DOCUMENT
    );

    await setDoc(
        docRef,
        {
            appearance: data,
            updatedAt: serverTimestamp(),
        },
        { merge: true }
    );
};
