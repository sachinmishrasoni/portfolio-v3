export interface ThemeColors {
    background: string;
    foreground: string;
    card: string;
    primary: string;
    primaryForeground: string;
    secondary: string;
    muted: string;
    mutedForeground: string;
    accent: string;
    border: string;
    input: string;
    ring: string;
}

export interface ThemePreset {
    id: string;
    name: string;
    light: ThemeColors;
    dark: ThemeColors;
}

export type ThemeMode = "light" | "dark" | "system";

export function applyTheme(
    preset: ThemePreset,
    mode: ThemeMode
) {
    const isDark =
        mode === "dark" ||
        (mode === "system" &&
            window.matchMedia("(prefers-color-scheme: dark)").matches);

    const colors = isDark ? preset.dark : preset.light;

    const root = document.documentElement;

    root.classList.toggle("dark", isDark);
    root.dataset.theme = preset.id;

    const variables: Record<string, string> = {
        "--background": colors.background,
        "--foreground": colors.foreground,
        "--card": colors.card,
        "--card-foreground": colors.foreground,
        "--primary": colors.primary,
        "--primary-foreground": colors.primaryForeground,
        "--secondary": colors.secondary,
        "--muted": colors.muted,
        "--muted-foreground": colors.mutedForeground,
        "--accent": colors.accent,
        "--border": colors.border,
        "--input": colors.input,
        "--ring": colors.ring,
    };

    Object.entries(variables).forEach(([key, value]) => {
        root.style.setProperty(key, value);
    });
}