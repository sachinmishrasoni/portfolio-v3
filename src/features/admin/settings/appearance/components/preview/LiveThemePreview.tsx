
"use client";

import { useEffect, useMemo, useState } from "react";
import { Moon, Sun, Monitor, Palette, PanelsTopLeft } from "lucide-react";

import StretchTabs, { type StretchTabItem } from "@/components/ui/stretchtabs";

import BrowserWindow from "./BrowserWindow";
import UIComponentsPreview from "./UIComponentsPreview";
import ColorPalettePreview from "./ColorPalettePreview";

import type { ThemePreset } from "../../themes/theme.types";
import type { ThemeMode } from "../../appearance.types";
import type { PreviewMode } from "./preview.constants";

interface LiveThemePreviewProps {
    theme: Pick<ThemePreset, "name" | "light" | "dark"> & {
        defaultMode?: ThemeMode;
    };
}

const MODES = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
] as const;

export default function LiveThemePreview({ theme }: LiveThemePreviewProps) {
    const [mode, setMode] = useState<PreviewMode>("light");
    const [systemDark, setSystemDark] = useState(false);

    useEffect(() => {
        const media = window.matchMedia("(prefers-color-scheme: dark)");
        setSystemDark(media.matches);

        const handleChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
        media.addEventListener("change", handleChange);

        return () => media.removeEventListener("change", handleChange);
    }, []);

    useEffect(() => {
        const defaultMode = theme.defaultMode ?? "light";
        setMode(defaultMode === "system" ? (systemDark ? "dark" : "light") : defaultMode);
    }, [theme.defaultMode, systemDark]);

    const colors = theme[mode];

    const previewTabs: StretchTabItem[] = useMemo(() => [
        {
            label: "Browser",
            value: "browser",
            icon: <PanelsTopLeft size={14} />,
            content: <BrowserWindow colors={colors} />,
        },
        {
            label: "Components",
            value: "components",
            icon: <Monitor size={14} />,
            content: <UIComponentsPreview colors={colors} mode={mode} />,
        },
        {
            label: "Colors",
            value: "colors",
            icon: <Palette size={14} />,
            content: <ColorPalettePreview colors={colors} mode={mode} />,
        },
    ], [colors, mode]);

    return (
        <div className="overflow-hidden rounded-xl border bg-card text-card-foreground">
            {/* Preview Header */}
            <div className="flex items-center justify-between gap-3 px-4 pt-4">
                <div className="min-w-0">
                    <h3 className="text-sm font-semibold">Live Preview</h3>
                    <p className="truncate text-xs text-muted-foreground">
                        {theme.name ? `${theme.name} theme` : "No theme selected"}
                    </p>
                </div>

                {/* Preview Mode */}
                <div
                    role="group"
                    aria-label="Preview mode"
                    className="inline-flex shrink-0 items-center rounded-full border bg-muted p-0.5"
                >
                    {MODES.map(({ value, label, icon: Icon }) => (
                        <button
                            key={value}
                            type="button"
                            aria-label={`${label} preview`}
                            title={label}
                            aria-pressed={mode === value}
                            onClick={() => setMode(value)}
                            className={`flex size-7 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                                mode === value
                                    ? "bg-background text-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            <Icon className="size-3.5" />
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-4 p-4">
                {/* Preview Tabs */}
                <StretchTabs items={previewTabs} size="small" fullWidth defaultValue="browser" />

                <p className="text-xs text-muted-foreground">
                    Preview only. Changes will be applied after saving the theme settings.
                </p>
            </div>
        </div>
    );
}
