"use client";

import { Plus } from "lucide-react";

import ThemePresetCard from "./ThemePresetCard";
import { ThemePreset } from "../../themes/theme.types";
import { Button } from "@/components/ui/button";

interface ThemePresetSectionProps {
    themes: ThemePreset[];
    selectedThemeId: string;
    onSelect: (themeId: string) => void;
    onCreateTheme: () => void;
}

export default function ThemePresetSection({
    themes,
    selectedThemeId,
    onSelect,
    onCreateTheme,
}: ThemePresetSectionProps) {
    return (
        <section className="space-y-4">
            {/* Section Heading */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0">
                    <h2 className="text-base font-bold tracking-tight text-foreground">
                        Theme Presets
                    </h2>
                    <p className="text-xs text-muted-foreground">
                        Choose a pre-built theme or create your own.
                    </p>
                </div>
                <Button
                    size="sm"
                    variant="outline"
                    type="button"
                    onClick={onCreateTheme}
                    // className="inline-flex items-center gap-2 border border-primary/20 bg-primary/5 px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
                    startIcon={<Plus size={18} />}
                >
                    Create Theme
                </Button>
            </div>

            {/* Theme Preset Cards */}
            {themes.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-2">
                    {themes.map((theme) => (
                        <ThemePresetCard
                            key={theme.id}
                            theme={theme}
                            isSelected={selectedThemeId === theme.id}
                            onSelect={onSelect}
                            onEdit={() => {}}
                            onDuplicate={() => {}}
                            onDelete={() => {}}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex min-h-32 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 p-5 text-center">
                    <p className="text-sm font-medium text-foreground">
                        No theme presets available
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Create your first theme preset to get started.
                    </p>
                </div>
            )}
        </section>
    );
}