
"use client";

import { useCallback, useEffect, useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Layout, Palette, Type } from "lucide-react";
import { toast } from "sonner";

import StretchTabs, {
    type StretchTabItem,
} from "@/components/ui/stretchtabs";

import AppearanceHeader from "@/features/admin/settings/appearance/components/AppearanceHeader";
import AppearanceActions from "@/features/admin/settings/appearance/components/AppearanceActions";
import AppearancePreview from "@/features/admin/settings/appearance/components/AppearancePreview";
import ThemeTab from "@/features/admin/settings/appearance/components/theme";

import { useThemesQuery } from "@/features/admin/settings/appearance/themes/hooks/theme.queries";

import {
    useAppearanceSettings,
    useSaveAppearanceSettings,
} from "@/features/admin/settings/appearance/hooks/useAppearanceSettings";

import { DEFAULT_APPEARANCE_SETTINGS } from "@/features/admin/settings/appearance/appearance.constants";

import type { AppearanceSettings } from "@/features/admin/settings/appearance/appearance.types";

import type { ThemePreset } from "@/features/admin/settings/appearance/themes/theme.types";

export default function AppearancePage() {
    // Queries
    const {
        data: themes = [],
        isLoading: isThemesLoading,
        isError: isThemesError,
    } = useThemesQuery();

    const {
        data: savedSettings,
        isLoading: isSettingsLoading,
        isError: isSettingsError,
    } = useAppearanceSettings();

    // Mutations
    const {
        mutateAsync: saveAppearance,
        isPending: isSaving,
    } = useSaveAppearanceSettings();

    // React Hook Form
    const methods = useForm<AppearanceSettings>({
        defaultValues: DEFAULT_APPEARANCE_SETTINGS,
        mode: "onChange",
    });

    const {
        handleSubmit,
        reset,
        setValue,
        formState: { isDirty },
    } = methods;

    // Initialize form with saved settings
    useEffect(() => {
        if (savedSettings) {
            reset(savedSettings.appearance);
        } else if (!isSettingsLoading && !isSettingsError) {
            reset(DEFAULT_APPEARANCE_SETTINGS);
        }
    }, [
        savedSettings,
        isSettingsLoading,
        isSettingsError,
        reset,
    ]);

    // Handle theme selection
    const handleThemeSelect = useCallback(
        (themeId: string) => {
            const selectedTheme: ThemePreset | null =
                themes.find((theme) => theme.id === themeId) ?? null;

            setValue("activeThemeId", themeId, {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: true,
            });

            setValue("activeTheme", selectedTheme, {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: true,
            });
        },
        [themes, setValue]
    );

    // Save Appearance Settings
    const onSubmit = async (data: AppearanceSettings) => {
        try {
            await saveAppearance(data);

            reset(data);

            toast.success(
                "Appearance settings saved successfully."
            );
        } catch (error) {
            console.error(
                "Failed to save appearance settings:",
                error
            );

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to save appearance settings."
            );
        }
    };

    // Save handler
    const handleSave = handleSubmit(onSubmit);

    // Cancel unsaved changes
    const handleCancel = useCallback(() => {
        reset(
            savedSettings?.appearance ??
            DEFAULT_APPEARANCE_SETTINGS
        );
    }, [savedSettings, reset]);

    // Reset form to defaults
    const handleReset = useCallback(() => {
        reset(DEFAULT_APPEARANCE_SETTINGS);
    }, [reset]);

    // Settings Tabs
    const tabItems: StretchTabItem[] = useMemo(
        () => [
            {
                label: "Theme",
                value: "theme",
                icon: <Palette size={15} />,
                content: (
                    <ThemeTab
                        themes={themes}
                        onCreateTheme={() => {
                            // Open existing Theme Preset dialog
                        }}
                        onSelectTheme={handleThemeSelect}
                    />
                ),
            },
            {
                label: "Colors",
                value: "colors",
                icon: <Palette size={15} />,
                content: <div>Colors</div>,
            },
            {
                label: "Typography",
                value: "typography",
                icon: <Type size={15} />,
                content: <div>Typography</div>,
            },
            {
                label: "Layout",
                value: "layout",
                icon: <Layout size={15} />,
                content: <div>Layout</div>,
            },
        ],
        [themes, handleThemeSelect]
    );

    // Loading state
    if (isSettingsLoading || isThemesLoading) {
        return (
            <div className="flex min-h-60 items-center justify-center">
                <p className="text-sm text-muted-foreground">
                    Loading appearance settings...
                </p>
            </div>
        );
    }

    // Error state
    if (isSettingsError || isThemesError) {
        return (
            <div className="flex min-h-60 items-center justify-center">
                <p className="text-sm text-destructive">
                    Failed to load appearance settings. Please try again.
                </p>
            </div>
        );
    }

    return (
        <FormProvider {...methods}>
            <form
                onSubmit={handleSave}
                className="space-y-6"
            >
                <AppearanceHeader />

                <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.9fr)]">
                    <section className="min-w-0">
                        <StretchTabs
                            items={tabItems}
                            defaultValue="theme"
                        />
                    </section>

                    <aside className="min-w-0 xl:sticky xl:top-6">
                        <AppearancePreview />
                    </aside>
                </div>

                <AppearanceActions
                    onSave={handleSave}
                    onReset={handleReset}
                    onCancel={handleCancel}
                    isSaving={isSaving}
                    isDirty={isDirty}
                />
            </form>
        </FormProvider>
    );
}
