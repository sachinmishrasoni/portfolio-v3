"use client";

import { useEffect } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { TextField } from "@/components/ui/forms";
import { Button } from "@/components/ui/button";

import { SOCIAL_INFO_DEFAULT_VALUES } from "../../profile.constants";
import { socialInfoSchema } from "../../profile.schema";

import type { SocialInfo } from "../../profile.types";
import type { SocialInfoFormValues } from "../../profile.schema";

interface SocialInfoFormProps {
    initialData?: SocialInfo | null;
    onSubmit: (values: SocialInfoFormValues) => Promise<void> | void;
    onCancel: () => void;
    isSubmitting?: boolean;
}

export default function SocialInfoForm({
    initialData,
    onSubmit,
    onCancel,
    isSubmitting = false,
}: SocialInfoFormProps) {
    const methods = useForm<SocialInfoFormValues>({
        resolver: zodResolver(socialInfoSchema),
        defaultValues: SOCIAL_INFO_DEFAULT_VALUES,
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
                    github: initialData.github ?? "",
                    linkedin: initialData.linkedin ?? "",
                    portfolio: initialData.portfolio ?? "",
                    contactEmail: initialData.contactEmail ?? "",
                }
                : SOCIAL_INFO_DEFAULT_VALUES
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
                        Social Profiles
                    </h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Controller
                            name="github"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-github"
                                    name={field.name}
                                    label="GitHub URL"
                                    placeholder="https://github.com/username"
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.github?.message}
                                />
                            )}
                        />

                        <Controller
                            name="linkedin"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-linkedin"
                                    name={field.name}
                                    label="LinkedIn URL"
                                    placeholder="https://linkedin.com/in/username"
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.linkedin?.message}
                                />
                            )}
                        />

                        <Controller
                            name="portfolio"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-portfolio"
                                    name={field.name}
                                    label="Portfolio URL"
                                    placeholder="https://yourportfolio.com"
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.portfolio?.message}
                                />
                            )}
                        />

                        <Controller
                            name="contactEmail"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-contact-email"
                                    name={field.name}
                                    type="email"
                                    label="Contact Email"
                                    placeholder="Enter contact email"
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.contactEmail?.message}
                                />
                            )}
                        />
                    </div>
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