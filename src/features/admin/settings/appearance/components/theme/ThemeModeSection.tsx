
"use client";

import { Monitor, Moon, Sun } from "lucide-react";

import ThemeModeCard from "./ThemeModeCard";
import type { ThemeMode, ThemeModeOption } from "./theme.types";

interface ThemeModeSectionProps {
    value: ThemeMode;
    onChange: (mode: ThemeMode) => void;
}

const themeModes: ThemeModeOption[] = [
    { label: "Light", value: "light", icon: Sun },
    { label: "Dark", value: "dark", icon: Moon },
    { label: "System", value: "system", icon: Monitor },
];

export default function ThemeModeSection({
    value,
    onChange,
}: ThemeModeSectionProps) {
    return (
        <section className="overflow-hidden rounded-xl border bg-card text-card-foreground p-3 space-y-4">
            {/* Section Heading */}
            <div className="space-y-0">
                <h2 className="text-base font-bold tracking-tight text-foreground">
                    Default Theme Mode
                </h2>

                <p className="text-xs text-muted-foreground">
                    Choose how your portfolio looks by default.
                </p>
            </div>

            {/* Theme Mode Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {themeModes.map((mode) => (
                    <ThemeModeCard
                        key={mode.value}
                        mode={mode}
                        isSelected={value === mode.value}
                        onSelect={onChange}
                    />
                ))}
            </div>
        </section>
    );
}
