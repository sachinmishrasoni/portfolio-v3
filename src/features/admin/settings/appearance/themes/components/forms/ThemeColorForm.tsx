
"use client";

import { Controller, type Control, type Path } from "react-hook-form";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ColorField } from "@/components/ui/forms";

import type { CreateThemePresetInput, ThemeColors, ThemeMode } from "../../theme.types";

interface ThemeColorFormProps {
    mode: ThemeMode;
    control: Control<CreateThemePresetInput>;
    disabled?: boolean;
}

const COLOR_GROUPS = {
    "Brand Colors": [
        { label: "Primary", key: "primary" },
        { label: "Primary Foreground", key: "primaryForeground" },
        { label: "Secondary", key: "secondary" },
        { label: "Secondary Foreground", key: "secondaryForeground" },
        { label: "Accent", key: "accent" },
        { label: "Accent Foreground", key: "accentForeground" },
    ],
    "Surface Colors": [
        { label: "Background", key: "background" },
        { label: "Foreground", key: "foreground" },
        { label: "Card", key: "card" },
        { label: "Card Foreground", key: "cardForeground" },
        { label: "Popover", key: "popover" },
        { label: "Popover Foreground", key: "popoverForeground" },
        { label: "Muted", key: "muted" },
        { label: "Muted Foreground", key: "mutedForeground" },
    ],
    "Other Colors": [
        { label: "Border", key: "border" },
        { label: "Input", key: "input" },
        { label: "Ring / Focus", key: "ring" },
        { label: "Destructive", key: "destructive" },
        { label: "Destructive Foreground", key: "destructiveForeground" },
    ],
} satisfies Record<string, { label: string; key: keyof ThemeColors }[]>;

const ThemeColorForm = ({ mode, control, disabled = false }: ThemeColorFormProps) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="capitalize">{mode} Mode Colors</CardTitle>
                <CardDescription>
                    Customize the color palette for {mode} mode.
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
                {Object.entries(COLOR_GROUPS).map(([group, fields]) => (
                    <div key={group} className="space-y-4">
                        <h3 className="text-sm font-semibold">{group}</h3>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {fields.map((item) => {
                                const fieldName =
                                    `${mode}.${item.key}` as Path<CreateThemePresetInput>;

                                return (
                                    <Controller
                                        key={fieldName}
                                        name={fieldName}
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <ColorField
                                                variant="outlined"
                                                id={`${mode}-${item.key}`}
                                                name={field.name}
                                                label={item.label}
                                                value={(field.value as string) ?? ""}
                                                onChange={field.onChange}
                                                onBlur={field.onBlur}
                                                disabled={disabled}
                                                error={fieldState.error?.message}
                                                placeholder="#FFFFFF"
                                                required
                                            />
                                        )}
                                    />
                                );
                            })}
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};

export default ThemeColorForm;
