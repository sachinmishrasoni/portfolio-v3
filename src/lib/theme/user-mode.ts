// Place at: lib/theme/user-mode.ts
// Set only when a visitor picks a mode from the header.
// next-themes' own "theme" key can't be used for this, because
// setTheme(defaultMode) writes to it as well.

const USER_MODE_KEY = "portfolio-user-mode";

export function getUserMode(): "light" | "dark" | null {
    try {
        const value = localStorage.getItem(USER_MODE_KEY);
        return value === "light" || value === "dark" ? value : null;
    } catch {
        return null;
    }
}

export function setUserMode(mode: "light" | "dark") {
    try {
        localStorage.setItem(USER_MODE_KEY, mode);
    } catch (error) {
        console.error("Unable to save theme preference:", error);
    }
}

export function clearUserMode() {
    try {
        localStorage.removeItem(USER_MODE_KEY);
    } catch (error) {
        console.error("Unable to clear theme preference:", error);
    }
}