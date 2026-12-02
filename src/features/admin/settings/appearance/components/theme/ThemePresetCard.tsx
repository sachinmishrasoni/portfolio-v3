
"use client";

import {
    Check,
    Copy,
    Download,
    Ellipsis,
    Pencil,
    Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import type {
    ThemePreset,
    ThemeColors,
} from "../../themes/theme.types";

interface ThemePresetCardProps {
    theme: ThemePreset;
    isSelected: boolean;
    onSelect: (themeId: string) => void;
    onEdit?: (theme: ThemePreset) => void;
    onDuplicate?: (theme: ThemePreset) => void;
    onDelete?: (theme: ThemePreset) => void;
}

// Color Swatches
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
                    className={`relative size-5 shrink-0 rounded-full border-2 border-card shadow-sm ${index > 0 ? "-ml-2" : ""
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

// Mini Theme Preview
const ThemePreview = ({ colors }: { colors: ThemeColors }) => {
    return (
        <div
            className="w-[88px] shrink-0 overflow-hidden rounded-lg border"
            style={{
                backgroundColor: colors.background,
                borderColor: colors.border,
            }}
        >
            {/* Preview Header */}
            <div
                className="flex h-4 items-center gap-1 px-1.5"
                style={{ backgroundColor: colors.muted }}
            >
                {[colors.primary, colors.secondary, colors.accent].map(
                    (color, index) => (
                        <span
                            key={index}
                            className="size-1 rounded-full"
                            style={{ backgroundColor: color }}
                        />
                    )
                )}
            </div>

            {/* Preview Content */}
            <div className="space-y-1 p-1.5">
                <div
                    className="h-1.5 rounded-full"
                    style={{ backgroundColor: colors.muted }}
                />

                <div
                    className="h-1 w-4/5 rounded-full"
                    style={{ backgroundColor: colors.muted }}
                />

                <div
                    className="h-1 w-3/5 rounded-full"
                    style={{ backgroundColor: colors.muted }}
                />

                <div
                    className="mt-1 h-1.5 w-7 rounded-full"
                    style={{ backgroundColor: colors.primary }}
                />
            </div>
        </div>
    );
};

// Export Theme JSON
const exportThemeJson = (theme: ThemePreset) => {
    const json = JSON.stringify(
        {
            name: theme.name,
            description: theme.description ?? "",
            light: theme.light,
            dark: theme.dark,
            status: theme.status,
            isDefault: theme.isDefault,
        },
        null,
        4
    );

    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${theme.slug || theme.name
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")}.json`;

    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
};

// Theme Preset Card
export default function ThemePresetCard({
    theme,
    isSelected,
    onSelect,
    onEdit,
    onDuplicate,
    onDelete,
}: ThemePresetCardProps) {
    const handleSelect = () => onSelect(theme.id);

    return (
        <div
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            onClick={handleSelect}
            onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    handleSelect();
                }
            }}
            className={`group relative flex w-full max-w-[450px] flex-col justify-between overflow-hidden rounded-2xl border-2 p-3 text-left transition-all duration-200 ${isSelected
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-border bg-card hover:border-primary/40 hover:shadow-sm"
                }`}
        >
            {/* Decorative Background */}
            <div
                className="pointer-events-none absolute -right-5 -top-12 h-28 w-48 rotate-[-15deg] rounded-[50%] opacity-15"
                style={{
                    background: `linear-gradient(120deg, ${theme.light.primary}, ${theme.light.accent})`,
                }}
            />

            {/* Theme Header */}
            <div className="relative z-10 flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-base font-semibold text-foreground leading-relaxed">
                            {theme.name}
                        </h3>

                        {theme.isDefault && (
                            <span className="rounded-full bg-primary/15 px-2.5 py-1 text-xs font-medium text-primary">
                                Default
                            </span>
                        )}
                    </div>

                    <p className="line-clamp-1 text-xs text-muted-foreground">
                        {theme.description || "No description available."}
                    </p>
                </div>

                {/* Selected Indicator */}
                <span
                    className={`flex size-5 shrink-0 items-center justify-center rounded-full ${isSelected
                        ? "bg-primary text-primary-foreground"
                        : "border-2 border-muted-foreground/40 bg-background"
                        }`}
                >
                    {isSelected && <Check size={14} strokeWidth={3} />}
                </span>
            </div>

            {/* Color Palettes and Preview */}
            <div className="relative z-10 flex items-center justify-between gap-3 py-2">
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex items-center gap-3">
                        <span className="w-10 shrink-0 text-sm font-medium text-muted-foreground">
                            Light
                        </span>
                        <ColorSwatches colors={theme.light} />
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="w-10 shrink-0 text-sm font-medium text-muted-foreground">
                            Dark
                        </span>
                        <ColorSwatches colors={theme.dark} />
                    </div>
                </div>

                <ThemePreview colors={theme.dark} />
            </div>

            {/* Bottom Actions */}
            <div className="relative z-10 flex items-center justify-between gap-3 border-t border-border/70 pt-3">
                <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-medium ${isSelected
                        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        : "border-border bg-muted/50 text-muted-foreground"
                        }`}
                >
                    {isSelected && <Check size={14} strokeWidth={2.5} />}
                    {isSelected ? "Active" : "Available"}
                </span>

                {/* Dropdown Actions */}
                <DropdownMenu>
                    <DropdownMenuTrigger
                        render={
                            <Button
                                type="button"
                                // variant="ghost"
                                // size="icon"
                                variant="ghost"
                                size="sm"
                                aria-label={`Manage ${theme.name}`}
                                onClick={(event) => event.stopPropagation()}
                            // className="size-8 rounded-lg border border-border bg-background/50 hover:bg-muted"
                            >
                                <Ellipsis className="size-5" />
                            </Button>
                        }
                    />

                    <DropdownMenuContent
                        align="end"
                        className="w-48"
                        onClick={(event) => event.stopPropagation()}
                    >
                        {onEdit && (
                            <DropdownMenuItem onClick={() => onEdit(theme)}>
                                <Pencil className="mr-2 size-4" />
                                Edit Theme
                            </DropdownMenuItem>
                        )}

                        {onDuplicate && (
                            <DropdownMenuItem onClick={() => onDuplicate(theme)}>
                                <Copy className="mr-2 size-4" />
                                Duplicate Theme
                            </DropdownMenuItem>
                        )}

                        <DropdownMenuItem onClick={() => exportThemeJson(theme)}>
                            <Download className="mr-2 size-4" />
                            Export JSON
                        </DropdownMenuItem>

                        {onDelete && (
                            <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    onClick={() => onDelete(theme)}
                                    disabled={theme.isDefault}
                                    className="text-destructive focus:text-destructive"
                                >
                                    <Trash2 className="mr-2 size-4" />
                                    Delete Theme
                                </DropdownMenuItem>
                            </>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    );
}
