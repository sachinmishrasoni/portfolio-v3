
"use client";

import type { ThemeMode, ThemeModeCardProps } from "./theme.types";

const ThemeModePreview = ({ mode }: { mode: ThemeMode }) => {
    const isLight = mode === "light";

    return (
        <div
            className={`flex h-[75px] w-full flex-col overflow-hidden rounded-lg border shadow-sm ${isLight
                    ? "border-indigo-200 bg-white"
                    : "border-slate-700 bg-[#171c2b]"
                }`}
        >
            {/* Browser Header */}
            <div
                className={`flex h-5 items-center gap-1 px-2 ${isLight ? "bg-indigo-100" : "bg-[#252d40]"
                    }`}
            >
                <span className="size-1.5 rounded-full bg-purple-500" />
                <span className="size-1.5 rounded-full bg-emerald-500" />
                <span className="size-1.5 rounded-full bg-cyan-500" />
            </div>

            {/* Browser Content */}
            <div className="flex flex-1 gap-1.5 p-1.5">
                <div
                    className={`w-1/3 rounded ${isLight ? "bg-indigo-100" : "bg-[#303a50]"
                        }`}
                />

                <div className="flex flex-1 flex-col gap-1">
                    <div
                        className={`h-4 rounded ${isLight ? "bg-indigo-100" : "bg-[#303a50]"
                            }`}
                    />
                    <div
                        className={`h-1.5 rounded ${isLight ? "bg-indigo-100" : "bg-[#303a50]"
                            }`}
                    />
                    <div
                        className={`h-1.5 w-3/4 rounded ${isLight ? "bg-indigo-100" : "bg-[#303a50]"
                            }`}
                    />
                </div>
            </div>
        </div>
    );
};

export default function ThemeModeCard({
    mode,
    isSelected,
    onSelect,
}: ThemeModeCardProps) {
    const Icon = mode.icon;

    return (
        <button
            type="button"
            onClick={() => onSelect(mode.value)}
            aria-pressed={isSelected}
            className={`flex w-full flex-col gap-3 rounded-xl border-2 p-3 text-left transition-all duration-200 cursor-pointer ${isSelected
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border bg-card hover:border-primary/40 hover:bg-muted/30"
                }`}
        >
            {/* Top Row: Icon, Label and Radio */}
            <div className="flex w-full items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <Icon
                        size={18}
                        strokeWidth={2}
                        className="text-foreground"
                    />

                    <span className="text-sm font-semibold text-foreground">
                        {mode.label}
                    </span>
                </div>

                {/* Radio Indicator */}
                <div
                    className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${isSelected
                            ? "border-primary"
                            : "border-muted-foreground/40"
                        }`}
                >
                    {isSelected && (
                        <span className="size-2.5 rounded-full bg-primary" />
                    )}
                </div>
            </div>

            {/* Bottom: Theme Preview */}
            <ThemeModePreview mode={mode.value} />
        </button>
    );
}
