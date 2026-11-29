
import { z } from "zod";

// HEX Color Schema
const hexColorSchema = z
    .string()
    .regex(/^#([A-Fa-f0-9]{6})$/, "Enter a valid HEX color");

// Theme Colors Schema
export const themeColorsSchema = z.object({
    primary: hexColorSchema,
    primaryForeground: hexColorSchema,

    secondary: hexColorSchema,
    secondaryForeground: hexColorSchema,

    accent: hexColorSchema,
    accentForeground: hexColorSchema,

    background: hexColorSchema,
    foreground: hexColorSchema,

    card: hexColorSchema,
    cardForeground: hexColorSchema,

    popover: hexColorSchema,
    popoverForeground: hexColorSchema,

    muted: hexColorSchema,
    mutedForeground: hexColorSchema,

    border: hexColorSchema,
    input: hexColorSchema,
    ring: hexColorSchema,

    destructive: hexColorSchema,
    destructiveForeground: hexColorSchema,
});

// Base Theme Schema
const themeBaseSchema = z.object({
    name: z.string()
        .trim()
        .min(3, "Theme name must be at least 3 characters")
        .max(50, "Theme name cannot exceed 50 characters"),

    slug: z.string()
        .trim()
        .min(3, "Slug must be at least 3 characters")
        .max(60, "Slug cannot exceed 60 characters")
        .regex(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            "Only lowercase letters, numbers and hyphens are allowed"
        ),

    description: z.string()
        .trim()
        .max(200, "Description cannot exceed 200 characters")
        .optional(),

    // Both theme palettes are required
    light: themeColorsSchema,
    dark: themeColorsSchema,

    // true = Active, false = Inactive
    status: z.boolean(),

    isDefault: z.boolean(),
});

// Create Theme Schema
export const createThemeSchema = themeBaseSchema;

// Update Theme Schema
export const updateThemeSchema = themeBaseSchema.partial();

// Export Types
export type CreateThemeFormValues = z.infer<typeof createThemeSchema>;
export type UpdateThemeFormValues = z.infer<typeof updateThemeSchema>;
export type ThemeColorsFormValues = z.infer<typeof themeColorsSchema>;
