import type { Timestamp } from "firebase/firestore";

export interface BasicInfo {
    fullName: string;
    displayName: string;
    email: string;
    phone: string;
    location: string;
    dateOfBirth?: string;
    profileImage: string;
    resumeUrl: string;
    resumeFileName: string;
    resumeFileSize: string;
}

export interface ProfessionalInfo {
    professionalTitle: string;
    currentPosition: string;
    currentCompany: string;
    totalExperience: string;
    primarySpecialization: string;
    professionalSummary: string;
}

export interface SocialInfo {
    github: string;
    linkedin: string;
    portfolio: string;
    contactEmail: string;
}

export interface Profile {
    basicInfo: BasicInfo;
    professionalInfo: ProfessionalInfo;
    socialInfo: SocialInfo;
    totalProjects?: number;
    updatedAt?: Timestamp;
}

export type ProfileSection = "basic" | "professional" | "social";