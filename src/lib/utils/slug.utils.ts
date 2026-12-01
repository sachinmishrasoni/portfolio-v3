import {
    collection,
    getDocs,
    query,
    where,
} from "firebase/firestore";

import { db } from "@/lib/firebase/client";

// Generate URL-friendly slug
export const generateSlug = (value: string): string => {
    return value
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

// Generate unique slug for a Firestore collection
export const generateUniqueSlug = async (
    collectionName: string,
    value: string,
    excludeId?: string
): Promise<string> => {
    const baseSlug = generateSlug(value);

    if (!baseSlug) {
        throw new Error("Unable to generate a valid slug.");
    }

    const collectionRef = collection(db, collectionName);

    const snapshot = await getDocs(
        query(collectionRef, where("slug", "==", baseSlug))
    );

    const existingSlugs = new Set(
        snapshot.docs
            .filter((item) => item.id !== excludeId)
            .map((item) => item.data().slug as string)
    );

    if (!existingSlugs.has(baseSlug)) {
        return baseSlug;
    }

    let count = 1;
    let slug = `${baseSlug}-${count}`;

    while (existingSlugs.has(slug)) {
        count++;
        slug = `${baseSlug}-${count}`;
    }

    return slug;
};