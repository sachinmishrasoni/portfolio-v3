
import type {
    ThemeColors,
    ThemeMode,
} from "./theme.types";

export const THEME_COLLECTION = "theme-presets";

export const THEME_MODES: {
    label: string;
    value: ThemeMode;
}[] = [
        { label: "Light Mode", value: "light" },
        { label: "Dark Mode", value: "dark" },
    ];


export const DEFAULT_LIGHT_COLORS: ThemeColors = {
    primary: "#7814E8",
    primaryForeground: "#FFFFFF",

    secondary: "#F3E8FF",
    secondaryForeground: "#7814E8",

    accent: "#EDE2FF",
    accentForeground: "#7814E8",

    background: "#FFFFFF",
    foreground: "#171329",

    card: "#FFFFFF",
    cardForeground: "#171329",

    popover: "#FFFFFF",
    popoverForeground: "#171329",

    muted: "#F5F3F9",
    mutedForeground: "#716A80",

    border: "#E5E1ED",
    input: "#E5E1ED",
    ring: "#7814E8",

    destructive: "#DC2626",
    destructiveForeground: "#FFFFFF",
};

export const DEFAULT_DARK_COLORS: ThemeColors = {
    primary: "#B58AFF",
    primaryForeground: "#211334",

    secondary: "#332A49",
    secondaryForeground: "#F8F7FC",

    accent: "#382B50",
    accentForeground: "#F8F7FC",

    background: "#171329",
    foreground: "#F8F7FC",

    card: "#211C35",
    cardForeground: "#F8F7FC",

    popover: "#211C35",
    popoverForeground: "#F8F7FC",

    muted: "#29233B",
    mutedForeground: "#B9ADC9",

    border: "#403750",
    input: "#403750",
    ring: "#B58AFF",

    destructive: "#EF4444",
    destructiveForeground: "#FFFFFF",
};

export const DEFAULT_THEME_VALUES = {
    name: "",
    slug: "",
    description: "",
    light: DEFAULT_LIGHT_COLORS,
    dark: DEFAULT_DARK_COLORS,
    status: true,
    isDefault: false,
};

export const USER_THEME_PREFERENCE_KEY = "portfolio-user-theme-mode";
export const APPEARANCE_CACHE_KEY = "portfolio-appearance";
