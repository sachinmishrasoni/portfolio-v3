
"use client";

import type { ThemeColors } from "../../themes/theme.types";
import { PALETTE_COLORS, toKebab } from "./preview.constants";

interface ColorPalettePreviewProps {
    colors: ThemeColors;
    mode: "light" | "dark";
}

export default function ColorPalettePreview({ colors, mode }: ColorPalettePreviewProps) {
    return (
        <section>
            <div className="mb-3">
                <h4 className="text-sm font-semibold">Color Palette</h4>
                <p className="text-xs text-muted-foreground">Colors in {mode} mode.</p>
            </div>

            <div className="grid grid-cols-4 gap-x-2 gap-y-3">
                {PALETTE_COLORS.map((key) => (
                    <div key={key} className="min-w-0">
                        <div className="h-9 rounded-md border" style={{ backgroundColor: colors[key] }} />
                        <p className="mt-1 truncate text-[11px] font-medium">{toKebab(key)}</p>
                        <p className="truncate text-[10px] text-muted-foreground" title={colors[key]}>
                            {colors[key]}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
