
"use client";

import type { ICellRendererParams } from "ag-grid-community";
import type { ThemePreset } from "../../../theme.types";

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

const ThemeColorCell = ({
    data,
}: ICellRendererParams<ThemePreset>) => {
    if (!data) return null;

    const renderSwatches = (colors: ThemePreset["light"]) => (
        <div className="flex items-center -space-x-1">
            {[colors.primary, colors.secondary, colors.accent, colors.background].map(
                (color, index) => (
                    <span
                        key={index}
                        title={color}
                        className="size-4 rounded-full border-2 border-background"
                        style={{ backgroundColor: color }}
                    />
                )
            )}
        </div>
    );

    return (
        <Popover>
            <PopoverTrigger className="cursor-pointer rounded-md p-1 transition-colors hover:bg-muted">
                {renderSwatches(data.light)}
            </PopoverTrigger>

            <PopoverContent align="start" className="w-auto space-y-1 p-3">
                <div className="flex items-center gap-3">
                    <span className="w-20 text-xs font-medium text-foreground">
                        Light Mode:
                    </span>
                    {renderSwatches(data.light)}
                </div>

                <div className="flex items-center gap-3">
                    <span className="w-20 text-xs font-medium text-foreground">
                        Dark Mode:
                    </span>
                    {renderSwatches(data.dark)}
                </div>
            </PopoverContent>
        </Popover>
    );
};

export default ThemeColorCell;
