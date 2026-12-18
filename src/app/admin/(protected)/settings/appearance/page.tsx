
"use client";

import { useCallback, useEffect, useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useTheme } from "next-themes";
import { Layout, Palette, Type } from "lucide-react";
import { toast } from "sonner";

import StretchTabs, { type StretchTabItem } from "@/components/ui/stretchtabs";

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

import { clearUserMode } from "@/lib/theme/user-mode";
import { AsyncState, EmptyState } from "@/components/common/states";

export default function AppearancePage() {
    const { setTheme } = useTheme();

    // Queries
    const { data: themes = [], isLoading: isThemesLoading, isError: isThemesError } = useThemesQuery();
    const { data: savedSettings, isLoading: isSettingsLoading, isError: isSettingsError } = useAppearanceSettings();

    // Mutations
    const { mutateAsync: saveAppearance, isPending: isSaving } = useSaveAppearanceSettings();

    // React Hook Form
    const methods = useForm<AppearanceSettings>({
        defaultValues: DEFAULT_APPEARANCE_SETTINGS,
        mode: "onChange",
    });

    const { handleSubmit, reset, setValue, formState: { isDirty } } = methods;

    // Initialize form with saved settings
    useEffect(() => {
        if (savedSettings) {
            reset(savedSettings.appearance);
        } else if (!isSettingsLoading && !isSettingsError) {
            reset(DEFAULT_APPEARANCE_SETTINGS);
        }
    }, [savedSettings, isSettingsLoading, isSettingsError, reset]);

    // Handle theme selection
    const handleThemeSelect = useCallback((themeId: string) => {
        const selectedTheme: ThemePreset | null = themes.find((theme) => theme.id === themeId) ?? null;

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
    }, [themes, setValue]);

    // Save Appearance Settings
    const onSubmit = async (data: AppearanceSettings) => {
        const modeChanged = data.defaultMode !== savedSettings?.appearance?.defaultMode;

        try {
            await saveAppearance(data);
            reset(data);

            // Apply the new default mode to the admin's current session.
            if (modeChanged) {
                clearUserMode();
                setTheme(data.defaultMode);
            }

            toast.success("Appearance settings saved successfully.");
        } catch (error) {
            console.error("Failed to save appearance settings:", error);
            toast.error(error instanceof Error ? error.message : "Failed to save appearance settings.");
        }
    };

    // Save handler
    const handleSave = handleSubmit(onSubmit);

    // Cancel unsaved changes
    const handleCancel = useCallback(() => {
        reset(savedSettings?.appearance ?? DEFAULT_APPEARANCE_SETTINGS);
    }, [savedSettings, reset]);

    // Reset form to defaults
    const handleReset = useCallback(() => {
        reset(DEFAULT_APPEARANCE_SETTINGS, { keepDefaultValues: true });
    }, [reset]);

    // Settings Tabs
    const tabItems: StretchTabItem[] = useMemo(() => [
        {
            label: "Theme",
            value: "theme",
            icon: <Palette size={15} />,
            content: (
                <ThemeTab
                    themes={themes}
                    onSelectTheme={handleThemeSelect}
                />
            ),
        },
        {
            label: "Colors",
            value: "colors",
            icon: <Palette size={15} />,
            content: <EmptyState message="Colors settings coming soon..." />,
        },
        {
            label: "Typography",
            value: "typography",
            icon: <Type size={15} />,
            content: <EmptyState message="Typography settings coming soon..." />,
        },
        {
            label: "Layout",
            value: "layout",
            icon: <Layout size={15} />,
            content: <EmptyState message="Layout settings coming soon..." />,
        },
    ], [themes, handleThemeSelect]);

    return (
        <AsyncState
            isLoading={isSettingsLoading || isThemesLoading}
            loadingMessage="Loading appearance settings..."
            isError={isSettingsError || isThemesError}
            errorMessage="Failed to load appearance settings. Please try again."
            emptyMessage="No appearance settings found."
        >
            <FormProvider {...methods}>
                <form onSubmit={handleSave} className="space-y-5">
                    <AppearanceHeader />

                    <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.9fr)]">
                        <section className="min-w-0">
                            <StretchTabs
                                // size="small"
                                defaultValue="theme"
                                items={tabItems}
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
        </AsyncState>
    );
}
