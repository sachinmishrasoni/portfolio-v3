
import { Timestamp } from "firebase/firestore";

export type ThemeMode = "light" | "dark";

// export type ThemePresetStatus = "active" | "inactive";

export interface ThemeColors {
    primary: string;
    primaryForeground: string;

    secondary: string;
    secondaryForeground: string;

    accent: string;
    accentForeground: string;

    background: string;
    foreground: string;

    card: string;
    cardForeground: string;

    popover: string;
    popoverForeground: string;

    muted: string;
    mutedForeground: string;

    border: string;
    input: string;
    ring: string;

    destructive: string;
    destructiveForeground: string;
}

export interface ThemePreset {
    id: string;

    // Basic Information
    name: string;
    slug: string;
    description?: string;

    // Mode-wise Color Configuration
    light: ThemeColors;
    dark: ThemeColors;

    // Status
    status: boolean;
    isDefault: boolean;

    // Audit Information
    createdAt: Date;
    updatedAt: Date;
}

export type CreateThemePresetInput = Omit<
    ThemePreset,
    "id" | "slug" | "createdAt" | "updatedAt"
>;

export type UpdateThemePresetInput = Partial<
    Omit<ThemePreset, "id" | "slug" | "createdAt" | "updatedAt">
>;
