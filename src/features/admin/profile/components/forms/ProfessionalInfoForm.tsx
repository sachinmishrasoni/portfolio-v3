"use client";

import { useEffect } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    TextField,
    TextareaField,
} from "@/components/ui/forms";
import { Button } from "@/components/ui/button";

import { PROFESSIONAL_INFO_DEFAULT_VALUES } from "../../profile.constants";
import { professionalInfoSchema } from "../../profile.schema";

import type { ProfessionalInfo } from "../../profile.types";
import type { ProfessionalInfoFormValues } from "../../profile.schema";

interface ProfessionalInfoFormProps {
    initialData?: ProfessionalInfo | null;
    onSubmit: (values: ProfessionalInfoFormValues) => Promise<void> | void;
    onCancel: () => void;
    isSubmitting?: boolean;
}

export default function ProfessionalInfoForm({
    initialData,
    onSubmit,
    onCancel,
    isSubmitting = false,
}: ProfessionalInfoFormProps) {
    const methods = useForm<ProfessionalInfoFormValues>({
        resolver: zodResolver(professionalInfoSchema),
        defaultValues: PROFESSIONAL_INFO_DEFAULT_VALUES,
    });

    const {
        handleSubmit,
        control,
        reset,
        formState: { errors },
    } = methods;

    useEffect(() => {
        reset(
            initialData
                ? {
                    professionalTitle: initialData.professionalTitle ?? "",
                    currentPosition: initialData.currentPosition ?? "",
                    currentCompany: initialData.currentCompany ?? "",
                    totalExperience: initialData.totalExperience ?? "",
                    primarySpecialization: initialData.primarySpecialization ?? "",
                    professionalSummary: initialData.professionalSummary ?? "",
                }
                : PROFESSIONAL_INFO_DEFAULT_VALUES
        );
    }, [initialData, reset]);

    return (
        <FormProvider {...methods}>
            <form
                noValidate
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
            >
                <div className="space-y-3">
                    <h3 className="text-sm font-semibold">
                        Professional Details
                    </h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Controller
                            name="professionalTitle"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-professional-title"
                                    name={field.name}
                                    label="Professional Title"
                                    placeholder="e.g. Frontend Developer"
                                    required
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.professionalTitle?.message}
                                />
                            )}
                        />

                        <Controller
                            name="currentPosition"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-current-position"
                                    name={field.name}
                                    label="Current Position"
                                    placeholder="e.g. Junior Frontend Developer"
                                    required
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.currentPosition?.message}
                                />
                            )}
                        />

                        <Controller
                            name="currentCompany"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-current-company"
                                    name={field.name}
                                    label="Current Company"
                                    placeholder="Enter company name"
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.currentCompany?.message}
                                />
                            )}
                        />

                        <Controller
                            name="totalExperience"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-total-experience"
                                    name={field.name}
                                    label="Total Experience"
                                    placeholder="e.g. 2+ Years"
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.totalExperience?.message}
                                />
                            )}
                        />

                        <Controller
                            name="primarySpecialization"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-specialization"
                                    name={field.name}
                                    label="Primary Specialization"
                                    placeholder="e.g. React.js, Next.js, TypeScript"
                                    required
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.primarySpecialization?.message}
                                />
                            )}
                        />
                    </div>
                </div>

                <div className="space-y-3">
                    <h3 className="text-sm font-semibold">
                        Professional Summary
                    </h3>

                    <Controller
                        name="professionalSummary"
                        control={control}
                        render={({ field }) => (
                            <TextareaField
                                variant="outlined"
                                id="profile-professional-summary"
                                name={field.name}
                                label="Professional Summary"
                                placeholder="Write a short overview of your professional background and expertise."
                                rows={4}
                                required
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                disabled={isSubmitting}
                                error={errors.professionalSummary?.message}
                            />
                        )}
                    />
                </div>

                <div className="flex justify-end gap-3 border-t border-border pt-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </Button>

                    <Button type="submit" loading={isSubmitting} loadingText="Saving...">
                        Save Changes
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
}