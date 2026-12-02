
export const THEME_BOOTSTRAP_SCRIPT = `
(function () {
    try {
        var cached = localStorage.getItem("portfolio-appearance");

        if (!cached) return;

        var appearance = JSON.parse(cached);
        var theme = appearance.theme;
        var mode = appearance.mode;

        if (!theme || !theme.light || !theme.dark) return;

        var isDark =
            mode === "dark" ||
            (mode === "system" &&
                window.matchMedia("(prefers-color-scheme: dark)").matches);

        var colors = isDark ? theme.dark : theme.light;
        var root = document.documentElement;

        root.classList.toggle("dark", isDark);
        root.dataset.theme = theme.id;

        var variables = {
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
            "--destructive-foreground": colors.destructiveForeground
        };

        Object.keys(variables).forEach(function (key) {
            if (variables[key]) {
                root.style.setProperty(key, variables[key]);
            }
        });
    } catch (error) {
        console.error("Theme bootstrap failed:", error);
    }
})();
`;
