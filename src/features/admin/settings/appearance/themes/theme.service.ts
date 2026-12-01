
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    serverTimestamp,
    Timestamp,
    updateDoc,
} from "firebase/firestore";

import { db } from "@/lib/firebase/client";
import { generateUniqueSlug } from "@/lib/utils/slug.utils";
import { checkUniqueField } from "@/lib/utils/firestore.utils";

import { createThemeSchema } from "./theme.schema";

import type {
    CreateThemePresetInput,
    UpdateThemePresetInput,
    ThemePreset,
} from "./theme.types";

const THEME_COLLECTION = "theme-presets";
const themeCollection = collection(db, THEME_COLLECTION);

// Map Firestore document
const mapTheme = (
    id: string,
    data: Record<string, unknown>
): ThemePreset => ({
    ...(data as Omit<ThemePreset, "id" | "createdAt" | "updatedAt">),
    id,
    createdAt:
        data.createdAt instanceof Timestamp
            ? data.createdAt.toDate()
            : new Date(),
    updatedAt:
        data.updatedAt instanceof Timestamp
            ? data.updatedAt.toDate()
            : new Date(),
});

// Validate unique theme name
const validateUniqueThemeName = async (
    name: string,
    excludeId?: string
): Promise<void> => {
    const isUnique = await checkUniqueField(
        THEME_COLLECTION,
        "nameLowercase",
        name.trim().toLowerCase(),
        excludeId
    );

    if (!isUnique) {
        throw new Error("A theme with this name already exists.");
    }
};

// Create Theme
export const createTheme = async (
    data: CreateThemePresetInput
): Promise<string> => {
    const validatedData = createThemeSchema.parse(data);

    await validateUniqueThemeName(validatedData.name);

    const slug = await generateUniqueSlug(
        THEME_COLLECTION,
        validatedData.name
    );

    const docRef = await addDoc(themeCollection, {
        ...validatedData,
        nameLowercase: validatedData.name.trim().toLowerCase(),
        slug,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    });

    return docRef.id;
};

// Get All Themes
export const getThemes = async (): Promise<ThemePreset[]> => {
    const snapshot = await getDocs(themeCollection);

    return snapshot.docs.map((themeDoc) =>
        mapTheme(themeDoc.id, themeDoc.data())
    );
};

// Get Theme By ID
export const getThemeById = async (
    themeId: string
): Promise<ThemePreset | null> => {
    const docRef = doc(db, THEME_COLLECTION, themeId);
    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) return null;

    return mapTheme(snapshot.id, snapshot.data());
};

// Update Theme
export const updateTheme = async (
    themeId: string,
    data: UpdateThemePresetInput
): Promise<void> => {
    const existingTheme = await getThemeById(themeId);

    if (!existingTheme) {
        throw new Error("Theme not found.");
    }

    // Merge existing theme with updated data
    const mergedData = {
        ...existingTheme,
        ...data,
        light: {
            ...existingTheme.light,
            ...data.light,
        },
        dark: {
            ...existingTheme.dark,
            ...data.dark,
        },
    };

    // Validate complete theme data
    const validatedData = createThemeSchema.parse(mergedData);

    // Check name uniqueness, excluding the current theme
    await validateUniqueThemeName(validatedData.name, themeId);

    // Generate a new slug only when the theme name changes
    const slug =
        validatedData.name.trim() !== existingTheme.name.trim()
            ? await generateUniqueSlug(
                THEME_COLLECTION,
                validatedData.name,
                themeId
            )
            : existingTheme.slug;

    const docRef = doc(db, THEME_COLLECTION, themeId);

    await updateDoc(docRef, {
        ...validatedData,
        nameLowercase: validatedData.name.trim().toLowerCase(),
        slug,
        updatedAt: serverTimestamp(),
    });
};

// Delete Theme
export const deleteTheme = async (
    themeId: string
): Promise<void> => {
    const existingTheme = await getThemeById(themeId);

    if (!existingTheme) {
        throw new Error("Theme not found.");
    }

    if (existingTheme.isDefault) {
        throw new Error("Default theme cannot be deleted.");
    }

    const docRef = doc(db, THEME_COLLECTION, themeId);
    await deleteDoc(docRef);
};

// Duplicate Theme
export const duplicateTheme = async (
    themeId: string
): Promise<string> => {
    const existingTheme = await getThemeById(themeId);

    if (!existingTheme) {
        throw new Error("Theme not found.");
    }

    const duplicateData: CreateThemePresetInput = {
        name: `${existingTheme.name} Copy`,
        description: existingTheme.description,
        light: existingTheme.light,
        dark: existingTheme.dark,
        status: false,
        isDefault: false,
    };

    return createTheme(duplicateData);
};
