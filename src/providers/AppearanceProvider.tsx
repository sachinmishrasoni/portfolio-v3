
// "use client";

// import { useEffect } from "react";
// import { useTheme } from "next-themes";

// import { applyTheme } from "@/lib/theme/apply-theme";
// import { useAppearanceSettings } from "@/features/admin/settings/appearance/hooks/useAppearanceSettings";
// import { useThemesQuery } from "@/features/admin/settings/appearance/themes/hooks/theme.queries";

// const APPEARANCE_CACHE_KEY = "portfolio-appearance";

// export default function AppearanceProvider({
//     children,
// }: {
//     children: React.ReactNode;
// }) {
//     const { setTheme, resolvedTheme } = useTheme();

//     const { data: settings } = useAppearanceSettings();
//     const { data: themes = [] } = useThemesQuery();

//     console.log("AppearanceProvider - Settings:", settings);

//     const appearance = settings?.appearance;

//     const activeTheme = themes.find((theme) => theme.id === appearance?.activeThemeId);

//     // Apply saved mode through next-themes
//     useEffect(() => {
//         if (!appearance?.mode) return;

//         setTheme(appearance.mode);
//     }, [appearance?.mode, setTheme]);

//     // Apply theme colors and update local cache
//     useEffect(() => {
//         if (!appearance || !activeTheme || !resolvedTheme) return;

//         if (resolvedTheme !== "light" && resolvedTheme !== "dark") {
//             return;
//         }

//         // Apply colors
//         applyTheme(activeTheme, resolvedTheme);

//         // Cache selected theme for next page refresh
//         try {
//             localStorage.setItem(
//                 APPEARANCE_CACHE_KEY,
//                 JSON.stringify({
//                     mode: appearance.mode,
//                     theme: activeTheme,
//                 })
//             );
//         } catch (error) {
//             console.error("Unable to cache appearance settings:", error);
//         }
//     }, [appearance, activeTheme, resolvedTheme]);

//     return <>{children}</>;
// }


"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";

import { applyTheme } from "@/lib/theme/apply-theme";
import { useAppearanceSettings } from "@/features/admin/settings/appearance/hooks/useAppearanceSettings";

const APPEARANCE_CACHE_KEY = "portfolio-appearance";

export default function AppearanceProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const { resolvedTheme } = useTheme();

    const { data: settings } = useAppearanceSettings();

    const appearance = settings?.appearance;
    const activeTheme = appearance?.activeTheme;

    useEffect(() => {
        if (!activeTheme || !resolvedTheme) return;

        if (resolvedTheme !== "light" && resolvedTheme !== "dark") return;

        // Apply the selected preset using the visitor's current mode.
        applyTheme(activeTheme, resolvedTheme);

        // Cache the applied theme for initial loading if needed.
        try {
            localStorage.setItem(
                APPEARANCE_CACHE_KEY,
                JSON.stringify({
                    mode: resolvedTheme,
                    theme: activeTheme,
                })
            );
        } catch (error) {
            console.error("Unable to cache appearance settings:", error);
        }
    }, [activeTheme, resolvedTheme]);

    return <>{children}</>;
}