
"use client";

import { useState } from "react";
import { Check, Copy, FileJson } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";

import type {
    CreateThemePresetInput,
    ThemeColors,
} from "../../theme.types";

import { DEFAULT_THEME_VALUES } from "../../theme.constants";

interface ImportThemeJsonDrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onApply: (values: CreateThemePresetInput) => void;
}

const COLOR_KEYS: (keyof ThemeColors)[] = [
    "primary",
    "primaryForeground",
    "secondary",
    "secondaryForeground",
    "accent",
    "accentForeground",
    "background",
    "foreground",
    "card",
    "cardForeground",
    "popover",
    "popoverForeground",
    "muted",
    "mutedForeground",
    "border",
    "input",
    "ring",
    "destructive",
    "destructiveForeground",
];

const EXAMPLE_JSON = {
    name: "Ocean Blue",
    description: "A modern blue theme with a clean interface.",
    light: {
        primary: "#2563EB",
        primaryForeground: "#FFFFFF",
        secondary: "#E0F2FE",
        secondaryForeground: "#075985",
        accent: "#DBEAFE",
        accentForeground: "#1E40AF",
        background: "#FFFFFF",
        foreground: "#0F172A",
        card: "#FFFFFF",
        cardForeground: "#0F172A",
        popover: "#FFFFFF",
        popoverForeground: "#0F172A",
        muted: "#F1F5F9",
        mutedForeground: "#64748B",
        border: "#E2E8F0",
        input: "#E2E8F0",
        ring: "#2563EB",
        destructive: "#DC2626",
        destructiveForeground: "#FFFFFF",
    },
    dark: {
        primary: "#60A5FA",
        primaryForeground: "#0F172A",
        secondary: "#1E3A5F",
        secondaryForeground: "#BFDBFE",
        accent: "#1E40AF",
        accentForeground: "#DBEAFE",
        background: "#020617",
        foreground: "#F8FAFC",
        card: "#0F172A",
        cardForeground: "#F8FAFC",
        popover: "#0F172A",
        popoverForeground: "#F8FAFC",
        muted: "#1E293B",
        mutedForeground: "#94A3B8",
        border: "#334155",
        input: "#334155",
        ring: "#60A5FA",
        destructive: "#EF4444",
        destructiveForeground: "#FFFFFF",
    },
    status: true,
    isDefault: false,
};

const EXAMPLE_JSON_STRING = JSON.stringify(EXAMPLE_JSON, null, 4);

// Validate Theme Colors
const isThemeColors = (value: unknown): value is ThemeColors => {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
        return false;
    }

    const colors = value as Record<string, unknown>;

    return COLOR_KEYS.every(
        (key) =>
            typeof colors[key] === "string" &&
            /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(
                colors[key] as string
            )
    );
};

// Parse and Validate Theme JSON
const parseThemeJson = (json: string): CreateThemePresetInput => {
    const parsed: unknown = JSON.parse(json);

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("JSON must contain a theme object.");
    }

    const data = parsed as Record<string, unknown>;

    if (typeof data.name !== "string" || !data.name.trim()) {
        throw new Error("Theme name is required.");
    }

    if (!isThemeColors(data.light)) {
        throw new Error("Light mode colors are missing or invalid.");
    }

    if (!isThemeColors(data.dark)) {
        throw new Error("Dark mode colors are missing or invalid.");
    }

    if (
        data.description !== undefined &&
        typeof data.description !== "string"
    ) {
        throw new Error("Description must be a string.");
    }

    if (
        data.status !== undefined &&
        typeof data.status !== "boolean"
    ) {
        throw new Error("Status must be true or false.");
    }

    if (
        data.isDefault !== undefined &&
        typeof data.isDefault !== "boolean"
    ) {
        throw new Error("isDefault must be true or false.");
    }

    return {
        name: data.name.trim(),
        description:
            typeof data.description === "string"
                ? data.description
                : "",
        light: data.light,
        dark: data.dark,
        status:
            typeof data.status === "boolean"
                ? data.status
                : DEFAULT_THEME_VALUES.status,
        isDefault:
            typeof data.isDefault === "boolean"
                ? data.isDefault
                : DEFAULT_THEME_VALUES.isDefault,
    };
};

export default function ImportThemeJsonDrawer({
    open,
    onOpenChange,
    onApply,
}: ImportThemeJsonDrawerProps) {
    const [json, setJson] = useState("");

    // Apply Imported JSON
    const handleApply = () => {
        try {
            const values = parseThemeJson(json);

            onApply(values);
            onOpenChange(false);
            setJson("");

            toast.success("Theme JSON applied to the form.");
        } catch (error) {
            toast.error(
                error instanceof SyntaxError
                    ? "Invalid JSON syntax. Please check your JSON."
                    : error instanceof Error
                        ? error.message
                        : "Unable to import theme JSON."
            );
        }
    };

    // Copy Example JSON
    const handleCopyExample = async () => {
        try {
            await navigator.clipboard.writeText(EXAMPLE_JSON_STRING);
            toast.success("Example JSON copied.");
        } catch {
            toast.error("Unable to copy example JSON.");
        }
    };

    // Load Example JSON
    const handleLoadExample = () => {
        setJson(EXAMPLE_JSON_STRING);
    };

    // Clear Editor
    const handleClear = () => {
        setJson("");
    };

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent
                side="right"
                className="flex h-full w-full flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl"
            >
                {/* Fixed Header */}
                <SheetHeader className="shrink-0 border-b px-4 py-3 text-left">
                    <SheetTitle className="flex items-center gap-2 text-lg font-semibold">
                        <FileJson className="size-5 text-primary" />
                        Import Theme JSON
                    </SheetTitle>
                </SheetHeader>

                {/* Scrollable Content */}
                <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-4">

                    {/* Description */}
                    <div className="rounded-lg border bg-muted/30 px-4 py-3">
                        <p className="text-xs leading-relaxed text-muted-foreground">
                            Import your theme configuration using JSON.
                            Paste your configuration below or load the
                            example to get started. Your existing form
                            values will be replaced after applying.
                        </p>
                    </div>

                    {/* Editor Heading */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="space-y-1">
                            <h3 className="text-sm font-semibold">
                                JSON Configuration
                            </h3>

                            <p className="text-xs text-muted-foreground">
                                Paste your theme JSON configuration below.
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={handleLoadExample}
                            >
                                <FileJson className="mr-2 size-4" />
                                Example
                            </Button>

                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={handleCopyExample}
                            >
                                <Copy className="mr-2 size-4" />
                                Copy
                            </Button>
                        </div>
                    </div>

                    {/* JSON Editor */}
                    <div className="overflow-hidden rounded-xl border bg-[#111827] shadow-sm">
                        {/* Editor Toolbar */}
                        <div className="flex h-10 items-center justify-between border-b border-white/10 bg-[#1F2937] px-4">
                            <div className="flex items-center gap-2">
                                <div className="size-2.5 rounded-full bg-red-400" />
                                <div className="size-2.5 rounded-full bg-yellow-400" />
                                <div className="size-2.5 rounded-full bg-green-400" />

                                <span className="ml-2 text-xs font-medium text-gray-300">
                                    theme.json
                                </span>
                            </div>

                            <span className="text-[10px] uppercase tracking-wider text-gray-400">
                                JSON
                            </span>
                        </div>

                        {/* Textarea */}
                        <Textarea
                            value={json}
                            onChange={(event) => setJson(event.target.value)}
                            placeholder={'{\n    "name": "My Theme",\n    "light": {},\n    "dark": {}\n}'}
                            className="min-h-[380px] w-full resize-y rounded-none border-0 bg-transparent px-4 py-4 font-mono text-xs leading-6 text-gray-100 shadow-none placeholder:text-gray-500 focus-visible:ring-0 focus-visible:ring-offset-0"
                            spellCheck={false}
                            wrap="off"
                        />

                        {/* Editor Footer */}
                        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2">
                            <span className="text-[11px] text-gray-400">
                                {json.split("\n").length} lines
                            </span>

                            <button
                                type="button"
                                onClick={handleClear}
                                className="text-xs text-gray-400 transition-colors hover:text-white"
                            >
                                Clear editor
                            </button>
                        </div>
                    </div>

                    {/* JSON Format Guide */}
                    <div className="rounded-xl border bg-muted/30 p-4">
                        <div className="mb-3 flex items-center gap-2">
                            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <FileJson className="size-4" />
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold">
                                    JSON Format Guide
                                </h4>

                                <p className="text-xs text-muted-foreground">
                                    Make sure your JSON follows this structure.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-2 text-xs text-muted-foreground">
                            <div className="flex items-center justify-between gap-3">
                                <span>Theme name</span>
                                <span className="font-medium text-foreground">
                                    Required
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3">
                                <span>Light mode colors</span>
                                <span className="font-medium text-foreground">
                                    19 required
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3">
                                <span>Dark mode colors</span>
                                <span className="font-medium text-foreground">
                                    19 required
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3">
                                <span>Status / Default</span>
                                <span className="font-medium text-foreground">
                                    Optional
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Helpful Note */}
                    <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-4 py-3">
                        <p className="text-xs leading-relaxed text-muted-foreground">
                            <span className="font-semibold text-foreground">
                                Note:
                            </span>{" "}
                            Applying JSON will replace the current theme
                            form values. You can review the imported
                            colors in the live preview before saving.
                        </p>
                    </div>
                </div>

                {/* Fixed Footer */}
                <div className="shrink-0 border-t bg-background px-4 py-3">
                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="button"
                            onClick={handleApply}
                            disabled={!json.trim()}
                        >
                            <Check className="mr-2 size-4" />
                            Apply to Form
                        </Button>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}
