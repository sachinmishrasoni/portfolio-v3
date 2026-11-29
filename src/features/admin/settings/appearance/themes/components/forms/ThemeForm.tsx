
"use client";

import { useState } from "react";
import { useForm, FormProvider, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiInfo, FiSettings, FiSliders } from "react-icons/fi";

import {
    TextareaField,
    TextField,
} from "@/components/ui/forms";

import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";

import FormSection from "@/components/common/FormSection";
import SettingSwitch from "@/components/common/SettingSwitch";

import type {
    CreateThemePresetInput,
    ThemeColors,
    ThemeMode,
} from "../../theme.types";

import { createThemeSchema } from "../../theme.schema";
import { DEFAULT_DARK_COLORS, DEFAULT_LIGHT_COLORS, DEFAULT_THEME_VALUES } from "../../theme.constants";

import ThemeColorForm from "./ThemeColorForm";
import ThemeFormActions from "./ThemeFormActions";
import ThemePreview from "../ThemePreview";

interface ThemeFormProps {
    onSubmit: (values: CreateThemePresetInput) => Promise<void> | void;
    onCancel?: () => void;
    initialData?: CreateThemePresetInput;
    isEdit?: boolean;
}

const ThemeForm = ({
    onSubmit,
    onCancel,
    initialData,
    isEdit = false,
}: ThemeFormProps) => {
    const [activeMode, setActiveMode] = useState<ThemeMode>("light");

    const methods = useForm<CreateThemePresetInput>({
        resolver: zodResolver(createThemeSchema),
        defaultValues: initialData ?? DEFAULT_THEME_VALUES,
        mode: "onSubmit",
        reValidateMode: "onBlur",
    });

    const {
        control,
        reset,
        handleSubmit,
        formState: { isSubmitting },
    } = methods;

    // Watch selected theme values for live preview
    const themeName = useWatch({
        control,
        name: "name",
    });

    const lightColors = useWatch({
        control,
        name: "light",
    });

    const darkColors = useWatch({
        control,
        name: "dark",
    });

    // Display only the currently selected mode
    const activeColors: ThemeColors =
        activeMode === "light"
            ? lightColors ?? DEFAULT_LIGHT_COLORS
            : darkColors ?? DEFAULT_DARK_COLORS;


    const handleFormSubmit = async (values: CreateThemePresetInput) => {
        console.log("Form Values:", values);
        await onSubmit(values);
    };

    const handleReset = () => {
        reset(initialData ?? DEFAULT_THEME_VALUES);
        setActiveMode("light");
    };

    const handleFormError = (errors: typeof methods.formState.errors) => {
        console.log("❌ Theme Form Validation Failed");
        console.log("Validation Errors:", errors);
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
                                    name="slug"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <TextField
                                            variant="outlined"
                                            id="theme-slug"
                                            name={field.name}
                                            label="Theme Slug"
                                            placeholder="ocean-blue"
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
                            <Tabs
                                value={activeMode}
                                onValueChange={(value) =>
                                    setActiveMode(value as ThemeMode)
                                }
                                className="w-full"
                            >
                                <TabsList className="grid h-11 w-full grid-cols-2">
                                    <TabsTrigger value="light">
                                        Light Mode
                                    </TabsTrigger>

                                    <TabsTrigger value="dark">
                                        Dark Mode
                                    </TabsTrigger>
                                </TabsList>

                                <TabsContent value="light" className="mt-2">
                                    <ThemeColorForm
                                        mode="light"
                                        control={control}
                                        disabled={isSubmitting}
                                    />
                                </TabsContent>

                                <TabsContent value="dark" className="mt-2">
                                    <ThemeColorForm
                                        mode="dark"
                                        control={control}
                                        disabled={isSubmitting}
                                    />
                                </TabsContent>
                            </Tabs>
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
                            <ThemePreview
                                colors={activeColors}
                                mode={activeMode}
                                themeName={themeName || "Theme Preview"}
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
        </FormProvider>
    );
};

export default ThemeForm;
