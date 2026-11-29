
"use client";

import type { CSSProperties } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import type { ThemeColors, ThemeMode } from "../theme.types";

interface ThemePreviewProps {
    colors: ThemeColors;
    mode: ThemeMode;
    themeName?: string;
}

const ThemePreview = ({
    colors,
    mode,
    themeName = "Theme Preview",
}: ThemePreviewProps) => {
    const previewStyle: CSSProperties = {
        backgroundColor: colors.background,
        color: colors.foreground,
        borderColor: colors.border,
    };

    const colorGroups = [
        { label: "Primary", color: colors.primary },
        { label: "Secondary", color: colors.secondary },
        { label: "Accent", color: colors.accent },
        { label: "Background", color: colors.background },
        { label: "Foreground", color: colors.foreground },
        { label: "Muted", color: colors.muted },
        { label: "Border", color: colors.border },
        { label: "Destructive", color: colors.destructive },
    ];

    return (
        <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between gap-3">
                <div>
                    <CardTitle className="text-base">
                        {themeName || "Theme Preview"}
                    </CardTitle>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Live preview of your selected theme colors
                    </p>
                </div>

                <Badge variant="outline" className="capitalize">
                    {mode} Mode
                </Badge>
            </CardHeader>

            <CardContent>
                <div
                    style={previewStyle}
                    className="overflow-hidden rounded-xl border text-sm"
                >
                    {/* Navigation */}
                    <header
                        className="flex items-center justify-between gap-3 border-b px-4 py-3"
                        style={{ borderColor: colors.border }}
                    >
                        <div className="flex items-center gap-2">
                            <div
                                className="flex size-8 items-center justify-center rounded-lg font-bold"
                                style={{
                                    backgroundColor: colors.primary,
                                    color: colors.primaryForeground,
                                }}
                            >
                                S
                            </div>

                            <span className="font-semibold">
                                My Portfolio
                            </span>
                        </div>

                        <nav className="hidden items-center gap-4 text-xs sm:flex">
                            <span style={{ color: colors.mutedForeground }}>
                                Home
                            </span>
                            <span style={{ color: colors.mutedForeground }}>
                                Projects
                            </span>
                            <span style={{ color: colors.primary }}>
                                About
                            </span>
                        </nav>

                        <button
                            type="button"
                            className="rounded-md px-3 py-2 text-xs font-medium"
                            style={{
                                backgroundColor: colors.primary,
                                color: colors.primaryForeground,
                            }}
                        >
                            Contact
                        </button>
                    </header>

                    {/* Hero Section */}
                    <section className="grid gap-5 p-5 sm:grid-cols-2 sm:items-center sm:p-7">
                        <div className="space-y-3">
                            <span
                                className="text-xs font-semibold"
                                style={{ color: colors.primary }}
                            >
                                HELLO, I'M A DEVELOPER
                            </span>

                            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                Building Digital Experiences
                            </h3>

                            <p
                                className="text-xs leading-6"
                                style={{ color: colors.mutedForeground }}
                            >
                                A sample description to demonstrate typography,
                                foreground and background color combinations.
                            </p>

                            <div className="flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    className="rounded-md px-4 py-2 text-xs font-medium"
                                    style={{
                                        backgroundColor: colors.primary,
                                        color: colors.primaryForeground,
                                    }}
                                >
                                    View Projects
                                </button>

                                <button
                                    type="button"
                                    className="rounded-md border px-4 py-2 text-xs font-medium"
                                    style={{
                                        backgroundColor: colors.secondary,
                                        color: colors.secondaryForeground,
                                        borderColor: colors.border,
                                    }}
                                >
                                    Download CV
                                </button>
                            </div>
                        </div>

                        <div
                            className="flex min-h-36 items-center justify-center rounded-xl"
                            style={{
                                backgroundColor: colors.muted,
                                color: colors.mutedForeground,
                            }}
                        >
                            <div className="text-center">
                                <div
                                    className="mx-auto mb-2 flex size-16 items-center justify-center rounded-full text-xl font-bold"
                                    style={{
                                        backgroundColor: colors.accent,
                                        color: colors.accentForeground,
                                    }}
                                >
                                    SR
                                </div>

                                <p className="text-xs font-medium">
                                    Profile Preview
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Featured Projects */}
                    <section className="space-y-3 px-5 pb-5 sm:px-7">
                        <div className="flex items-center justify-between">
                            <h4 className="font-semibold">
                                Featured Projects
                            </h4>

                            <span
                                className="text-xs"
                                style={{ color: colors.primary }}
                            >
                                View all
                            </span>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            {[1, 2].map((item) => (
                                <div
                                    key={item}
                                    className="space-y-3 rounded-lg border p-4"
                                    style={{
                                        backgroundColor: colors.card,
                                        color: colors.cardForeground,
                                        borderColor: colors.border,
                                    }}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-semibold">
                                            Project 0{item}
                                        </span>

                                        <span
                                            className="rounded-full px-2 py-1 text-[10px]"
                                            style={{
                                                backgroundColor: colors.accent,
                                                color: colors.accentForeground,
                                            }}
                                        >
                                            Featured
                                        </span>
                                    </div>

                                    <div
                                        className="h-12 rounded-md"
                                        style={{
                                            backgroundColor: colors.muted,
                                        }}
                                    />

                                    <p
                                        className="text-xs"
                                        style={{
                                            color: colors.mutedForeground,
                                        }}
                                    >
                                        A sample project description for preview.
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* UI Components */}
                    <section
                        className="space-y-3 border-t p-5 sm:p-7"
                        style={{ borderColor: colors.border }}
                    >
                        <h4 className="font-semibold">UI Components</h4>

                        <div className="flex flex-wrap gap-2">
                            <button
                                type="button"
                                className="rounded-md px-3 py-2 text-xs"
                                style={{
                                    backgroundColor: colors.primary,
                                    color: colors.primaryForeground,
                                }}
                            >
                                Primary
                            </button>

                            <button
                                type="button"
                                className="rounded-md px-3 py-2 text-xs"
                                style={{
                                    backgroundColor: colors.secondary,
                                    color: colors.secondaryForeground,
                                }}
                            >
                                Secondary
                            </button>

                            <button
                                type="button"
                                className="rounded-md px-3 py-2 text-xs"
                                style={{
                                    backgroundColor: colors.destructive,
                                    color: colors.destructiveForeground,
                                }}
                            >
                                Destructive
                            </button>
                        </div>

                        <input
                            type="text"
                            readOnly
                            value="Sample input field"
                            aria-label="Sample input field"
                            className="h-10 w-full rounded-md border px-3 text-xs outline-none"
                            style={{
                                backgroundColor: colors.background,
                                color: colors.foreground,
                                borderColor: colors.input,
                            }}
                        />
                    </section>

                    {/* Color Palette */}
                    <section
                        className="border-t p-5 sm:p-7"
                        style={{ borderColor: colors.border }}
                    >
                        <h4 className="mb-3 font-semibold">
                            {mode === "light" ? "Light" : "Dark"} Color Palette
                        </h4>

                        <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
                            {colorGroups.map((item) => (
                                <div
                                    key={item.label}
                                    className="min-w-0 space-y-1.5"
                                >
                                    <div
                                        className="h-9 rounded-md border"
                                        style={{
                                            backgroundColor: item.color,
                                            borderColor: colors.border,
                                        }}
                                    />

                                    <p
                                        className="truncate text-[10px]"
                                        style={{
                                            color: colors.mutedForeground,
                                        }}
                                    >
                                        {item.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </CardContent>
        </Card>
    );
};

export default ThemePreview;
