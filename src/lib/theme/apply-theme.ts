
import type { ThemePreset } from "@/features/admin/settings/appearance/themes/theme.types";

export type ThemeMode = "light" | "dark" | "system";

export function applyTheme(
    preset: ThemePreset,
    mode: Exclude<ThemeMode, "system">,
) {
    const colors = mode === "dark" ? preset.dark : preset.light;
    const root = document.documentElement;

    root.dataset.theme = preset.id;

    const variables: Record<string, string> = {
        "--primary": colors.primary,
        "--primary-foreground": colors.primaryForeground,

        "--secondary": colors.secondary,
        "--secondary-foreground": colors.secondaryForeground,

        "--accent": colors.accent,
        "--accent-foreground": colors.accentForeground,

        "--background": colors.background,
        "--foreground": colors.foreground,

        "--card": colors.card,
        "--card-foreground": colors.cardForeground,

        "--popover": colors.popover,
        "--popover-foreground": colors.popoverForeground,

        "--muted": colors.muted,
        "--muted-foreground": colors.mutedForeground,

        "--border": colors.border,
        "--input": colors.input,
        "--ring": colors.ring,

        "--destructive": colors.destructive,
        "--destructive-foreground": colors.destructiveForeground,
    };

    Object.entries(variables).forEach(([key, value]) => {
        root.style.setProperty(key, value);
    });
}
