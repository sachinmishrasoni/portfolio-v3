"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";

import { applyTheme } from "@/lib/theme/apply-theme";
import { getUserMode } from "@/lib/theme/user-mode";
import { useAppearanceSettings } from "@/features/admin/settings/appearance/hooks/useAppearanceSettings";

const APPEARANCE_CACHE_KEY = "portfolio-appearance";

export default function AppearanceProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const { resolvedTheme, setTheme } = useTheme();

    const { data: settings } = useAppearanceSettings();

    const appearance = settings?.appearance;
    const activeTheme = appearance?.activeTheme;
    const defaultMode = appearance?.defaultMode;

    // Visitor's own choice wins; otherwise use the site default.
    useEffect(() => {
        if (!defaultMode) return;

        setTheme(getUserMode() ?? defaultMode);
    }, [defaultMode, setTheme]);

    // Apply preset colors for the current mode.
    useEffect(() => {
        if (!activeTheme) return;
        if (resolvedTheme !== "light" && resolvedTheme !== "dark") return;

        applyTheme(activeTheme, resolvedTheme);

        try {
            localStorage.setItem(
                APPEARANCE_CACHE_KEY,
                JSON.stringify({ mode: resolvedTheme, theme: activeTheme })
            );
        } catch (error) {
            console.error("Unable to cache appearance settings:", error);
        }
    }, [activeTheme, resolvedTheme]);

    return <>{children}</>;
}