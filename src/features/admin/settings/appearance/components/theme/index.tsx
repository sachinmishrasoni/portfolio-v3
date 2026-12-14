"use client";

import { useFormContext } from "react-hook-form";

import ThemeModeSection from "./ThemeModeSection";
import ThemePresetSection from "./ThemePresetSection";

import type { ThemePreset } from "../../themes/theme.types";
import type { AppearanceSettings } from "../../appearance.types";

interface ThemeTabProps {
    themes: ThemePreset[];
    onSelectTheme: (themeId: string) => void;
}

export default function ThemeTab({
    themes,
    onSelectTheme,
}: ThemeTabProps) {
    const { watch, setValue } = useFormContext<AppearanceSettings>();

    const themeMode = watch("defaultMode");
    const selectedThemeId = watch("activeThemeId");

    return (
        <div className="space-y-7">
            <ThemeModeSection
                value={themeMode}
                onChange={(mode) =>
                    setValue("defaultMode", mode, {
                        shouldDirty: true,
                        shouldTouch: true,
                    })
                }
            />

            <ThemePresetSection
                themes={themes}
                selectedThemeId={selectedThemeId}
                onSelect={onSelectTheme}
            />
        </div>
    );
}