
"use client";

import { useFormContext } from "react-hook-form";

import ThemeModeSection from "./ThemeModeSection";
import ThemePresetSection from "./ThemePresetSection";

import type { ThemePreset } from "../../themes/theme.types";
import type { AppearanceSettings } from "../../appearance.types";

interface ThemeTabProps {
    themes: ThemePreset[];
    onCreateTheme: () => void;
}

export default function ThemeTab({
    themes,
    onCreateTheme,
}: ThemeTabProps) {
    const { watch, setValue } = useFormContext<AppearanceSettings>();

    const themeMode = watch("mode");
    const selectedThemeId = watch("activeThemeId");

    const handleModeChange = (mode: AppearanceSettings["mode"]) => {
        setValue("mode", mode, {
            shouldDirty: true,
            shouldTouch: true,
        });
    };

    const handleThemeChange = (themeId: string) => {
        setValue("activeThemeId", themeId, {
            shouldDirty: true,
            shouldTouch: true,
        });
    };

    return (
        <div className="space-y-7">
            <ThemeModeSection
                value={themeMode}
                onChange={handleModeChange}
            />

            <ThemePresetSection
                themes={themes}
                selectedThemeId={selectedThemeId}
                onSelect={handleThemeChange}
                onCreateTheme={onCreateTheme}
            />
        </div>
    );
}
