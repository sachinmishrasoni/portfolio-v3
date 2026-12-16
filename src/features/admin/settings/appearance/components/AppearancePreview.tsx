"use client";

import { useFormContext } from "react-hook-form";

import LiveThemePreview from "./preview/LiveThemePreview";
import type { AppearanceSettings } from "../appearance.types";

export default function AppearancePreview() {
  const { watch } = useFormContext<AppearanceSettings>();

  const activeTheme = watch("activeTheme");
  const defaultMode = watch("defaultMode");

  if (!activeTheme) {
    return (
      <div className="rounded-xl border p-6 text-center text-sm text-muted-foreground">
        Select a theme to preview.
      </div>
    );
  }

  return (
    <LiveThemePreview
      theme={{
        name: activeTheme.name,
        light: activeTheme.light,
        dark: activeTheme.dark,
        defaultMode,
      }}
    />
  );
}