
"use client";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import BasicInfoForm from "./BasicInfoForm";
import ProfessionalInfoForm from "./ProfessionalInfoForm";
import SocialInfoForm from "./SocialInfoForm";

import type { Profile, ProfileSection } from "../../profile.types";

import type {
    BasicInfoFormValues,
    ProfessionalInfoFormValues,
    SocialInfoFormValues,
} from "../../profile.schema";

export type ProfileFormSubmit =
    | {
        section: "basic";
        values: BasicInfoFormValues;
    }
    | {
        section: "professional";
        values: ProfessionalInfoFormValues;
    }
    | {
        section: "social";
        values: SocialInfoFormValues;
    };

interface ProfileFormDialogProps {
    open: boolean;
    section: ProfileSection | null;
    initialData: Profile;
    onSave: (payload: ProfileFormSubmit) => Promise<void>;
    onOpenChange: (open: boolean) => void;
    isSubmitting?: boolean;
}

const sectionConfig: Record<
    ProfileSection,
    { title: string; description: string }
> = {
    basic: {
        title: "Basic Information",
        description: "Manage your personal details, profile image and resume.",
    },
    professional: {
        title: "Professional Information",
        description: "Manage your professional background and expertise.",
    },
    social: {
        title: "Social & Contact Information",
        description: "Manage your social profiles and contact information.",
    },
};

export default function ProfileFormDialog({
    open,
    section,
    initialData,
    onSave,
    onOpenChange,
    isSubmitting = false,
}: ProfileFormDialogProps) {
    const handleBasicSubmit = (values: BasicInfoFormValues) => {
        return onSave({
            section: "basic",
            values,
        });
    };

    const handleProfessionalSubmit = (
        values: ProfessionalInfoFormValues
    ) => {
        return onSave({
            section: "professional",
            values,
        });
    };

    const handleSocialSubmit = (values: SocialInfoFormValues) => {
        return onSave({
            section: "social",
            values,
        });
    };

    const handleCancel = () => onOpenChange(false);

    const config = section ? sectionConfig[section] : null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                {config && (
                    <>
                        <DialogHeader>
                            <DialogTitle>{config.title}</DialogTitle>
                            <DialogDescription>
                                {config.description}
                            </DialogDescription>
                        </DialogHeader>

                        {section === "basic" && (
                            <BasicInfoForm
                                key="basic"
                                initialData={initialData.basicInfo}
                                onSubmit={handleBasicSubmit}
                                onCancel={handleCancel}
                                isSubmitting={isSubmitting}
                            />
                        )}

                        {section === "professional" && (
                            <ProfessionalInfoForm
                                key="professional"
                                initialData={initialData.professionalInfo}
                                onSubmit={handleProfessionalSubmit}
                                onCancel={handleCancel}
                                isSubmitting={isSubmitting}
                            />
                        )}

                        {section === "social" && (
                            <SocialInfoForm
                                key="social"
                                initialData={initialData.socialInfo}
                                onSubmit={handleSocialSubmit}
                                onCancel={handleCancel}
                                isSubmitting={isSubmitting}
                            />
                        )}
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
