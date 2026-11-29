"use client";

import { useEffect } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    DateField,
    TextField,
} from "@/components/ui/forms";
import { Button } from "@/components/ui/button";

import { formatDateInput } from "@/lib/utils/date.utils";

import { BASIC_INFO_DEFAULT_VALUES } from "../../profile.constants";
import { basicInfoSchema } from "../../profile.schema";

import type { BasicInfo } from "../../profile.types";
import type { BasicInfoFormValues } from "../../profile.schema";

interface BasicInfoFormProps {
    initialData?: BasicInfo | null;
    onSubmit: (values: BasicInfoFormValues) => Promise<void> | void;
    onCancel: () => void;
    isSubmitting?: boolean;
}

export default function BasicInfoForm({
    initialData,
    onSubmit,
    onCancel,
    isSubmitting = false,
}: BasicInfoFormProps) {
    const methods = useForm<BasicInfoFormValues>({
        resolver: zodResolver(basicInfoSchema),
        defaultValues: BASIC_INFO_DEFAULT_VALUES,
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
                    fullName: initialData.fullName ?? "",
                    displayName: initialData.displayName ?? "",
                    email: initialData.email ?? "",
                    phone: initialData.phone ?? "",
                    location: initialData.location ?? "",
                    dateOfBirth: initialData.dateOfBirth ?? "",
                    profileImage: initialData.profileImage ?? "",
                    resumeUrl: initialData.resumeUrl ?? "",
                    resumeFileName: initialData.resumeFileName ?? "",
                    resumeFileSize: initialData.resumeFileSize ?? "",
                }
                : BASIC_INFO_DEFAULT_VALUES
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
                    <h3 className="text-sm font-semibold">Personal Information</h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Controller
                            name="fullName"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-full-name"
                                    name={field.name}
                                    label="Full Name"
                                    placeholder="Enter your full name"
                                    required
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.fullName?.message}
                                />
                            )}
                        />

                        <Controller
                            name="displayName"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-display-name"
                                    name={field.name}
                                    label="Display Name"
                                    placeholder="Enter display name"
                                    required
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.displayName?.message}
                                />
                            )}
                        />

                        <Controller
                            name="email"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-email"
                                    name={field.name}
                                    type="email"
                                    label="Email Address"
                                    placeholder="Enter email address"
                                    required
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.email?.message}
                                />
                            )}
                        />

                        <Controller
                            name="phone"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-phone"
                                    name={field.name}
                                    // type="tel"
                                    label="Phone Number"
                                    placeholder="Enter phone number"
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.phone?.message}
                                />
                            )}
                        />

                        <Controller
                            name="location"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-location"
                                    name={field.name}
                                    label="Location"
                                    placeholder="e.g. Noida, India"
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.location?.message}
                                />
                            )}
                        />

                        <Controller
                            name="dateOfBirth"
                            control={control}
                            render={({ field }) => (
                                <DateField
                                    variant="outlined"
                                    id="profile-date-of-birth"
                                    name={field.name}
                                    label="Date of Birth (Optional)"
                                    placeholder="Select date of birth"
                                    value={field.value ? formatDateInput(field.value) : ""}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.dateOfBirth?.message}
                                />
                            )}
                        />
                    </div>
                </div>

                <div className="space-y-3">
                    <h3 className="text-sm font-semibold">Profile Image</h3>

                    <Controller
                        name="profileImage"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                variant="outlined"
                                id="profile-image"
                                name={field.name}
                                label="Profile Image URL"
                                placeholder="https://example.com/profile.png"
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                disabled={isSubmitting}
                                error={errors.profileImage?.message}
                                hint="Image upload through Firebase Storage can be added separately."
                            />
                        )}
                    />
                </div>

                <div className="space-y-3">
                    <h3 className="text-sm font-semibold">Resume Information</h3>

                    <Controller
                        name="resumeUrl"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                variant="outlined"
                                id="profile-resume-url"
                                name={field.name}
                                label="Resume PDF URL"
                                placeholder="Paste your resume PDF URL"
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                disabled={isSubmitting}
                                error={errors.resumeUrl?.message}
                            />
                        )}
                    />

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Controller
                            name="resumeFileName"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-resume-name"
                                    name={field.name}
                                    label="Resume File Name"
                                    placeholder="Sam_Resume.pdf"
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.resumeFileName?.message}
                                />
                            )}
                        />

                        <Controller
                            name="resumeFileSize"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    id="profile-resume-size"
                                    name={field.name}
                                    label="Resume File Size"
                                    placeholder="e.g. 1.2 MB"
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                    error={errors.resumeFileSize?.message}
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