
import type { AppearanceSettings } from "./appearance.types";

export const DEFAULT_APPEARANCE_SETTINGS: AppearanceSettings = {
    defaultMode: "system",
    activeThemeId: "",
    activeTheme: null,
    typography: {
        fontFamily: "Inter",
        fontSize: "medium",
    },
    layout: {
        containerWidth: "wide",
        borderRadius: "medium",
    },
};
