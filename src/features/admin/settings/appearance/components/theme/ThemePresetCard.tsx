
"use client";

import { Check } from "lucide-react";
import type { ThemePreset, ThemeColors } from "../../themes/theme.types";

interface ThemePresetCardProps {
    theme: ThemePreset;
    isSelected: boolean;
    onSelect: (themeId: string) => void;
}

const ColorSwatches = ({ colors }: { colors: ThemeColors }) => {
    const swatches = [
        colors.primary,
        colors.secondary,
        colors.accent,
        colors.background,
    ];

    return (
        <div className="flex items-center">
            {swatches.map((color, index) => (
                <span
                    key={index}
                    title={color}
                    className={`relative size-5 shrink-0 rounded-full border-2 border-card shadow-sm ${index !== 0 ? "-ml-1.5" : ""
                        }`}
                    style={{
                        backgroundColor: color,
                        zIndex: swatches.length - index,
                    }}
                />
            ))}
        </div>
    );
};

export default function ThemePresetCard({
    theme,
    isSelected,
    onSelect,
}: ThemePresetCardProps) {
    const colors = theme.light;

    return (
        <button
            type="button"
            onClick={() => onSelect(theme.id)}
            aria-pressed={isSelected}
            className={`group relative flex w-full flex-col gap-4 overflow-hidden rounded-xl border-2 p-4 text-left transition-all duration-200 ${isSelected
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border bg-card hover:border-primary/40 hover:shadow-sm"
                }`}
        >
            {/* Decorative Background */}
            <div
                className="pointer-events-none absolute -right-3 -top-8 h-24 w-44 rotate-[-12deg] rounded-[50%] opacity-15 blur-[1px]"
                style={{
                    background: `linear-gradient(120deg, ${colors.primary}, ${colors.accent})`,
                }}
            />

            {/* Theme Name and Selection */}
            <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="truncate text-base font-semibold text-foreground">
                    {theme.name}
                </span>

                <span
                    className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-all ${isSelected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-muted-foreground/40 bg-background"
                        }`}
                >
                    {isSelected && <Check size={13} strokeWidth={3} />}
                </span>
            </div>

            {/* Light and Dark Color Palettes */}
            <div className="relative z-10 flex flex-col gap-2.5">
                <div className="flex items-center gap-3">
                    <span className="w-10 shrink-0 text-xs font-medium text-muted-foreground">
                        Light
                    </span>
                    <ColorSwatches colors={theme.light} />
                </div>

                <div className="flex items-center gap-3">
                    <span className="w-10 shrink-0 text-xs font-medium text-muted-foreground">
                        Dark
                    </span>
                    <ColorSwatches colors={theme.dark} />
                </div>
            </div>
        </button>
    );
}
