import type { Profile } from "./profile.types";

import type {
    BasicInfoFormValues,
    ProfessionalInfoFormValues,
    SocialInfoFormValues,
} from "./profile.schema";

export const INITIAL_PROFILE_DATA: Profile = {
    basicInfo: {
        fullName: "Sachin Mishra Soni",
        displayName: "",
        email: "",
        phone: "",
        location: "",
        dateOfBirth: "",
        profileImage: "",
        resumeUrl: "",
        resumeFileName: "",
        resumeFileSize: "",
    },
    professionalInfo: {
        professionalTitle: "",
        currentPosition: "",
        currentCompany: "",
        totalExperience: "",
        primarySpecialization: "",
        professionalSummary: "",
    },
    socialInfo: {
        github: "",
        linkedin: "",
        portfolio: "",
        contactEmail: "",
    },
    totalProjects: 0,
};

export const BASIC_INFO_DEFAULT_VALUES: BasicInfoFormValues = {
    ...INITIAL_PROFILE_DATA.basicInfo,
};

export const PROFESSIONAL_INFO_DEFAULT_VALUES: ProfessionalInfoFormValues = {
    ...INITIAL_PROFILE_DATA.professionalInfo,
};

export const SOCIAL_INFO_DEFAULT_VALUES: SocialInfoFormValues = {
    ...INITIAL_PROFILE_DATA.socialInfo,
};