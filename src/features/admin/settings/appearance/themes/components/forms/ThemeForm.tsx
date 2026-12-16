
"use client";

import { useMemo } from "react";
import { useForm, FormProvider, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiInfo, FiSettings, FiSliders } from "react-icons/fi";
import { Moon, Sun } from "lucide-react";

import { TextareaField, TextField } from "@/components/ui/forms";
import StretchTabs, { type StretchTabItem } from "@/components/ui/stretchtabs";
import FormSection from "@/components/common/FormSection";
import SettingSwitch from "@/components/common/SettingSwitch";

import LiveThemePreview from "@/features/admin/settings/appearance/components/preview/LiveThemePreview";

import type { CreateThemePresetInput } from "../../theme.types";

import { createThemeSchema } from "../../theme.schema";
import { DEFAULT_DARK_COLORS, DEFAULT_LIGHT_COLORS, DEFAULT_THEME_VALUES } from "../../theme.constants";

import ThemeColorForm from "./ThemeColorForm";
import ThemeFormActions from "./ThemeFormActions";
import ImportThemeJsonDrawer from "./ImportThemeJsonDrawer";

interface ThemeFormProps {
    onSubmit: (values: CreateThemePresetInput) => Promise<void> | void;
    onCancel?: () => void;
    initialData?: CreateThemePresetInput;
    isEdit?: boolean;
    isImportOpen?: boolean;
    onImportOpenChange?: (open: boolean) => void;
}

const ThemeForm = ({
    onSubmit,
    onCancel,
    initialData,
    isEdit = false,
    isImportOpen = false,
    onImportOpenChange = () => { },
}: ThemeFormProps) => {
    const methods = useForm<CreateThemePresetInput>({
        resolver: zodResolver(createThemeSchema),
        defaultValues: initialData ?? DEFAULT_THEME_VALUES,
        mode: "onSubmit",
        reValidateMode: "onBlur",
    });

    const {
        control,
        reset,
        setValue,
        handleSubmit,
        formState: { isSubmitting },
    } = methods;

    // Watch theme values for live preview
    const themeName = useWatch({ control, name: "name" });
    const lightColors = useWatch({ control, name: "light" });
    const darkColors = useWatch({ control, name: "dark" });

    // Theme color configuration tabs
    const colorTabItems: StretchTabItem[] = useMemo(() => [
        {
            label: "Light Mode",
            value: "light",
            icon: <Sun size={15} />,
            content: (
                <ThemeColorForm
                    mode="light"
                    control={control}
                    disabled={isSubmitting}
                />
            ),
        },
        {
            label: "Dark Mode",
            value: "dark",
            icon: <Moon size={15} />,
            content: (
                <ThemeColorForm
                    mode="dark"
                    control={control}
                    disabled={isSubmitting}
                />
            ),
        },
    ], [control, isSubmitting]);

    // Handle form submission
    const handleFormSubmit = async (values: CreateThemePresetInput) => {
        await onSubmit(values);
    };

    // Reset form
    const handleReset = () => {
        reset(initialData ?? DEFAULT_THEME_VALUES);
    };

    // Handle validation errors
    const handleFormError = (errors: typeof methods.formState.errors) => {
        console.log("Theme Form Validation Failed:", errors);
    };

    // Handle imported theme JSON
    const handleImportJson = (values: CreateThemePresetInput) => {
        reset(values, { keepDefaultValues: true });

        setValue("light.primary", values.light.primary, {
            shouldDirty: true,
            shouldValidate: true,
        });
    };

    return (
        <FormProvider {...methods}>
            <form
                id="theme-form"
                noValidate
                onSubmit={handleSubmit(handleFormSubmit, handleFormError)}
                className="w-full space-y-4"
            >
                <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1fr]">
                    {/* Left: Theme Form */}
                    <div className="min-w-0 space-y-4">
                        {/* Basic Information */}
                        <FormSection
                            icon={FiInfo}
                            title="Basic Information"
                            description="Enter the basic details of your theme preset."
                        >
                            <div className="grid gap-5 sm:grid-cols-2">
                                <Controller
                                    name="name"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <TextField
                                            variant="outlined"
                                            id="theme-name"
                                            name={field.name}
                                            label="Theme Name"
                                            placeholder="e.g. Ocean Blue"
                                            required
                                            value={field.value}
                                            onChange={field.onChange}
                                            onBlur={field.onBlur}
                                            disabled={isSubmitting}
                                            error={fieldState.error?.message}
                                        />
                                    )}
                                />

                                <Controller
                                    name="description"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <TextareaField
                                            variant="outlined"
                                            id="theme-description"
                                            name={field.name}
                                            label="Description"
                                            placeholder="Describe your theme..."
                                            rows={4}
                                            className="sm:col-span-2"
                                            value={field.value ?? ""}
                                            onChange={field.onChange}
                                            onBlur={field.onBlur}
                                            disabled={isSubmitting}
                                            error={fieldState.error?.message}
                                        />
                                    )}
                                />
                            </div>
                        </FormSection>

                        {/* Theme Color Configuration */}
                        <FormSection
                            icon={FiSliders}
                            title="Theme Color Configuration"
                            description="Configure Light and Dark color palettes for this theme preset."
                        >
                            <StretchTabs
                                size="small"
                                items={colorTabItems}
                                defaultValue="light"
                            />
                        </FormSection>

                        {/* Additional Settings */}
                        <FormSection
                            icon={FiSettings}
                            title="Additional Settings"
                            description="Configure the availability and default behavior of this preset."
                        >
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Controller
                                    name="status"
                                    control={control}
                                    render={({ field }) => (
                                        <SettingSwitch
                                            id="theme-status"
                                            label="Theme Status"
                                            description="Activate or deactivate this theme preset."
                                            checked={!!field.value}
                                            onCheckedChange={field.onChange}
                                            disabled={isSubmitting}
                                        />
                                    )}
                                />

                                <Controller
                                    name="isDefault"
                                    control={control}
                                    render={({ field }) => (
                                        <SettingSwitch
                                            id="theme-default"
                                            label="Set as Default"
                                            description="Use this preset as the default theme for your portfolio."
                                            checked={!!field.value}
                                            onCheckedChange={field.onChange}
                                            disabled={isSubmitting}
                                        />
                                    )}
                                />
                            </div>
                        </FormSection>
                    </div>

                    {/* Right: Live Theme Preview */}
                    <div className="min-w-0">
                        <div className="xl:sticky xl:top-6">
                            <LiveThemePreview
                                theme={{
                                    name: themeName || "Untitled Theme",
                                    light: lightColors ?? DEFAULT_LIGHT_COLORS,
                                    dark: darkColors ?? DEFAULT_DARK_COLORS,
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Form Actions */}
                <ThemeFormActions
                    isSubmitting={isSubmitting}
                    isEdit={isEdit}
                    onReset={handleReset}
                    onCancel={onCancel}
                />
            </form>

            {/* Import Theme JSON */}
            <ImportThemeJsonDrawer
                open={isImportOpen}
                onOpenChange={onImportOpenChange}
                onApply={handleImportJson}
            />
        </FormProvider>
    );
};

export default ThemeForm;
