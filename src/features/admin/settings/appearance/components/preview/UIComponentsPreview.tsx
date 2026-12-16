
"use client";

import type { ThemeColors } from "../../themes/theme.types";
import { getPreviewClasses, getPreviewVariables, PREVIEW_TRANSITION as fade } from "./preview.constants";

interface UIComponentsPreviewProps {
    colors: ThemeColors;
    mode: "light" | "dark";
}

function GroupLabel({ children }: { children: React.ReactNode }) {
    const c = getPreviewClasses();
    return <p className={`mb-1.5 text-[11px] ${c.mutedFg}`}>{children}</p>;
}

export default function UIComponentsPreview({ colors, mode }: UIComponentsPreviewProps) {
    const c = getPreviewClasses();

    return (
        <section>
            <div className="mb-2">
                <h4 className="text-sm font-semibold">UI Components</h4>
                <p className="text-xs text-muted-foreground">How common elements look in {mode} mode.</p>
            </div>

            <div style={getPreviewVariables(colors)} className={`space-y-4 rounded-xl border p-4 ${fade} ${c.bg} ${c.fg} ${c.border}`}>
                {/* Buttons */}
                <div>
                    <GroupLabel>Buttons</GroupLabel>
                    <div className="flex flex-wrap gap-2">
                        <span className={`rounded-lg px-3 py-1.5 text-xs font-medium ${c.primary} ${c.primaryFg}`}>Primary</span>
                        <span className={`rounded-lg px-3 py-1.5 text-xs font-medium ${c.secondary} ${c.secondaryFg}`}>Secondary</span>
                        <span className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${c.border}`}>Outline</span>
                        <span className={`rounded-lg px-3 py-1.5 text-xs font-medium ${c.destructive} ${c.destructiveFg}`}>Delete</span>
                    </div>
                </div>

                {/* Inputs */}
                <div>
                    <GroupLabel>Inputs</GroupLabel>
                    <div className="grid grid-cols-2 gap-3">
                        <div className={`rounded-lg border px-2.5 py-1.5 text-xs ${c.input} ${c.border} ${c.mutedFg}`}>Your name</div>
                        <div className={`rounded-lg border px-2.5 py-1.5 text-xs ${c.input} ${c.border} ${c.ring}`}>you@email.com</div>
                    </div>
                </div>

                {/* Badges */}
                <div>
                    <GroupLabel>Badges</GroupLabel>
                    <div className="flex flex-wrap gap-1.5">
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${c.primary} ${c.primaryFg}`}>New</span>
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${c.secondary} ${c.secondaryFg}`}>Draft</span>
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${c.accent} ${c.accentFg}`}>Featured</span>
                        <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${c.border}`}>Archived</span>
                    </div>
                </div>

                {/* Alert and Menu */}
                <div className="grid grid-cols-5 gap-3">
                    <div className="col-span-3">
                        <GroupLabel>Alert</GroupLabel>
                        <div className={`rounded-lg px-3 py-2 ${c.destructiveTint} ${c.destructiveText}`}>
                            <p className="text-xs font-semibold">Message not sent</p>
                            <p className="text-[11px]">That email address looks incomplete.</p>
                        </div>
                    </div>

                    <div className="col-span-2">
                        <GroupLabel>Menu</GroupLabel>
                        <div className={`rounded-lg border p-1 text-[11px] shadow-sm ${c.popover} ${c.popoverFg} ${c.border}`}>
                            <div className={`rounded-md px-2 py-1 ${c.accent} ${c.accentFg}`}>Edit</div>
                            <div className="px-2 py-1">Duplicate</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
