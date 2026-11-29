import {
    doc,
    getDoc,
    setDoc,
    serverTimestamp,
} from "firebase/firestore";

import { db } from "@/lib/firebase/client";

import type { Profile } from "./profile.types";
import type {
    BasicInfoFormValues,
    ProfessionalInfoFormValues,
    SocialInfoFormValues,
} from "./profile.schema";
import { BASIC_INFO_DEFAULT_VALUES, PROFESSIONAL_INFO_DEFAULT_VALUES, SOCIAL_INFO_DEFAULT_VALUES } from "./profile.constants";

const PROFILE_COLLECTION = "profile";
const PROFILE_DOCUMENT = "main";

const profileRef = doc(db, PROFILE_COLLECTION, PROFILE_DOCUMENT);

// Get profile
export const getProfile = async (): Promise<Profile | null> => {
    const snapshot = await getDoc(profileRef);

    // if (!snapshot.exists()) return null;

    if (!snapshot.exists()) {
        const initialData: Profile = {
            basicInfo: BASIC_INFO_DEFAULT_VALUES,
            professionalInfo: PROFESSIONAL_INFO_DEFAULT_VALUES,
            socialInfo: SOCIAL_INFO_DEFAULT_VALUES,
            totalProjects: 0,
        };

        await setDoc(profileRef, {
            ...initialData,
            updatedAt: serverTimestamp(),
        });

        return initialData;
    }


    const data = snapshot.data();

    return {
        basicInfo: {
            ...BASIC_INFO_DEFAULT_VALUES,
            ...(data.basicInfo ?? {}),
        },
        professionalInfo: {
            ...PROFESSIONAL_INFO_DEFAULT_VALUES,
            ...(data.professionalInfo ?? {}),
        },
        socialInfo: {
            ...SOCIAL_INFO_DEFAULT_VALUES,
            ...(data.socialInfo ?? {}),
        },
        totalProjects: data.totalProjects ?? 0,
        updatedAt: data.updatedAt,
    } as Profile;
};

// Get public profile
export const getPublicProfile = async () => {

    const snapshot = await getDoc(profileRef);

    if (!snapshot.exists()) return null;

    return snapshot.data();
};

// Create or update complete profile
export const updateProfile = async (
    data: Partial<Profile>
): Promise<void> => {
    await setDoc(
        profileRef,
        {
            ...data,
            updatedAt: serverTimestamp(),
        },
        { merge: true }
    );
};

// Update basic information
export const updateBasicInfo = async (
    values: BasicInfoFormValues
): Promise<void> => {
    await setDoc(
        profileRef,
        {
            basicInfo: values,
            updatedAt: serverTimestamp(),
        },
        { merge: true }
    );
};

// Update professional information
export const updateProfessionalInfo = async (
    values: ProfessionalInfoFormValues
): Promise<void> => {
    await setDoc(
        profileRef,
        {
            professionalInfo: values,
            updatedAt: serverTimestamp(),
        },
        { merge: true }
    );
};

// Update social information
export const updateSocialInfo = async (
    values: SocialInfoFormValues
): Promise<void> => {
    await setDoc(
        profileRef,
        {
            socialInfo: values,
            updatedAt: serverTimestamp(),
        },
        { merge: true }
    );
};