import {
    collection,
    getDocs,
    query,
    where,
} from "firebase/firestore";

import { db } from "@/lib/firebase/client";

export const checkUniqueField = async (
    collectionName: string,
    field: string,
    value: string,
    excludeId?: string
): Promise<boolean> => {
    const snapshot = await getDocs(
        query(
            collection(db, collectionName),
            where(field, "==", value.trim().toLowerCase())
        )
    );

    return !snapshot.docs.some((item) => item.id !== excludeId);
};