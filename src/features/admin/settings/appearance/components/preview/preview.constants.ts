
import type { CSSProperties } from "react";
import type { ThemeColors } from "../../themes/theme.types";

export type PreviewMode = "light" | "dark";

export const PREVIEW_VARIABLES = [
    "background", "foreground", "card", "cardForeground", "popover",
    "popoverForeground", "muted", "mutedForeground", "primary",
    "primaryForeground", "secondary", "secondaryForeground", "accent",
    "accentForeground", "border", "input", "ring", "destructive",
    "destructiveForeground",
] as const;

export const PALETTE_COLORS = [
    "background", "foreground", "card", "muted", "primary", "secondary",
    "accent", "border", "input", "ring", "mutedForeground", "destructive",
] as const;

export const toKebab = (value: string) =>
    value.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);

export const getPreviewVariables = (colors: ThemeColors): CSSProperties => {
    const variables = Object.fromEntries(
        PREVIEW_VARIABLES.map((key) => [`--pv-${toKebab(key)}`, colors[key]])
    );

    return variables as CSSProperties;
};

export const getPreviewClasses = () => ({
    bg: "bg-[var(--pv-background)]",
    fg: "text-[color:var(--pv-foreground)]",
    card: "bg-[var(--pv-card)]",
    cardFg: "text-[color:var(--pv-card-foreground)]",
    popover: "bg-[var(--pv-popover)]",
    popoverFg: "text-[color:var(--pv-popover-foreground)]",
    muted: "bg-[var(--pv-muted)]",
    mutedFg: "text-[color:var(--pv-muted-foreground)]",
    primary: "bg-[var(--pv-primary)]",
    primaryFg: "text-[color:var(--pv-primary-foreground)]",
    primaryBorder: "border-[color:color-mix(in_srgb,var(--pv-primary)_45%,transparent)]",
    secondary: "bg-[var(--pv-secondary)]",
    secondaryFg: "text-[color:var(--pv-secondary-foreground)]",
    accent: "bg-[var(--pv-accent)]",
    accentFg: "text-[color:var(--pv-accent-foreground)]",
    border: "border-[color:var(--pv-border)]",
    input: "bg-[var(--pv-input)]",
    destructive: "bg-[var(--pv-destructive)]",
    destructiveFg: "text-[color:var(--pv-destructive-foreground,var(--pv-primary-foreground))]",
    destructiveText: "text-[color:var(--pv-destructive)]",
    destructiveTint: "bg-[color-mix(in_srgb,var(--pv-destructive)_12%,var(--pv-card))]",
    ring: "shadow-[0_0_0_2px_var(--pv-card),0_0_0_4px_var(--pv-ring)]",
});

export const PREVIEW_TRANSITION = "transition-colors duration-300 motion-reduce:transition-none";
