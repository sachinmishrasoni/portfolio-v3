import { z } from "zod";

const optionalUrl = z.string().refine(
    (value) => {
        if (!value) return true;

        try {
            new URL(value);
            return true;
        } catch {
            return false;
        }
    },
    "Enter a valid URL"
);

export const basicInfoSchema = z.object({
    fullName: z.string().trim().min(1, "Full name is required"),
    displayName: z.string().trim().min(1, "Display name is required"),
    email: z.string().trim().email("Enter a valid email address"),
    phone: z.string(),
    location: z.string(),
    dateOfBirth: z.string().optional(),
    profileImage: optionalUrl,
    resumeUrl: optionalUrl,
    resumeFileName: z.string(),
    resumeFileSize: z.string(),
});

export const professionalInfoSchema = z.object({
    professionalTitle: z.string().trim().min(1, "Professional title is required"),
    currentPosition: z.string().trim().min(1, "Current position is required"),
    currentCompany: z.string(),
    totalExperience: z.string(),
    primarySpecialization: z.string().trim().min(1, "Primary specialization is required"),
    professionalSummary: z.string().trim().min(1, "Professional summary is required"),
});

export const socialInfoSchema = z.object({
    github: optionalUrl,
    linkedin: optionalUrl,
    portfolio: optionalUrl,
    contactEmail: z.union([
        z.string().trim().email("Enter a valid email address"),
        z.literal(""),
    ]),
});

export type BasicInfoFormValues = z.infer<typeof basicInfoSchema>;
export type ProfessionalInfoFormValues = z.infer<typeof professionalInfoSchema>;
export type SocialInfoFormValues = z.infer<typeof socialInfoSchema>;