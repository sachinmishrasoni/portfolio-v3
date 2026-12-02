import { DocumentReference } from "firebase/firestore";
import { ThemePreset } from "./themes/theme.types";

export type AppearanceMode = "light" | "dark" | "system";

export type FontSize = "small" | "medium" | "large";

export type ContainerWidth = "compact" | "wide" | "full";

export type BorderRadius = "none" | "small" | "medium" | "large";

export interface AppearanceTypography {
    fontFamily: string;
    fontSize: FontSize;
}

export interface AppearanceLayout {
    containerWidth: ContainerWidth;
    borderRadius: BorderRadius;
}

export interface AppearanceSettings {
    mode: AppearanceMode;
    activeThemeId: string;
    // activeTheme: DocumentReference<ThemePreset> | null;
    activeTheme: ThemePreset | null;
    typography: AppearanceTypography;
    layout: AppearanceLayout;
}

export interface Settings {
    appearance: AppearanceSettings;
    updatedAt?: Date;
}
