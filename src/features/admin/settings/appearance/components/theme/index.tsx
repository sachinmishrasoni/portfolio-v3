"use client";

import { useFormContext } from "react-hook-form";

import ThemeModeSection from "./ThemeModeSection";
import ThemePresetSection from "./ThemePresetSection";

import type { ThemePreset } from "../../themes/theme.types";
import type { AppearanceSettings } from "../../appearance.types";

interface ThemeTabProps {
    themes: ThemePreset[];
    onCreateTheme: () => void;
    onSelectTheme: (themeId: string) => void;
}

export default function ThemeTab({
    themes,
    onCreateTheme,
    onSelectTheme,
}: ThemeTabProps) {
    const { watch, setValue } = useFormContext<AppearanceSettings>();

    const themeMode = watch("mode");
    const selectedThemeId = watch("activeThemeId");

    return (
        <div className="space-y-7">
            <ThemeModeSection
                value={themeMode}
                onChange={(mode) =>
                    setValue("mode", mode, {
                        shouldDirty: true,
                        shouldTouch: true,
                    })
                }
            />

            <ThemePresetSection
                themes={themes}
                selectedThemeId={selectedThemeId}
                onSelect={onSelectTheme}
                onCreateTheme={onCreateTheme}
            />
        </div>
    );
}