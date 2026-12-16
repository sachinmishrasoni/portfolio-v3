
"use client";

import { Lock } from "lucide-react";
import type { ThemeColors } from "../../themes/theme.types";
import { getPreviewClasses, getPreviewVariables, PREVIEW_TRANSITION as fade } from "./preview.constants";

interface BrowserWindowProps {
    colors: ThemeColors;
}

export default function BrowserWindow({ colors }: BrowserWindowProps) {
    const c = getPreviewClasses();

    return (
        <div
            style={getPreviewVariables(colors)}
            className={`overflow-hidden rounded-xl border shadow-sm ${fade} ${c.bg} ${c.fg} ${c.border}`}
        >
            {/* Browser Header */}
            <div className={`flex items-center gap-3 border-b px-3 py-2 ${fade} ${c.muted} ${c.border}`}>
                <div className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="size-2.5 rounded-full bg-[#febc2e]" />
                    <span className="size-2.5 rounded-full bg-[#28c840]" />
                </div>

                <div className={`flex flex-1 items-center gap-1.5 truncate rounded-full border px-3 py-1 text-[11px] ${c.bg} ${c.mutedFg} ${c.border}`}>
                    <Lock className="size-3 shrink-0" />
                    yoursite.com
                </div>
            </div>

            {/* Website Content */}
            <div className="relative overflow-hidden">
                <svg
                    viewBox="0 0 200 200"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute right-0 top-0 h-72 w-3/5 fill-[var(--pv-primary)] opacity-[0.14]"
                >
                    <path d="M200 10 C 140 50, 150 130, 40 200 L200 200 Z" />
                </svg>

                <div className="relative">
                    {/* Navigation */}
                    <div className="flex items-center justify-between px-5 py-4 text-xs">
                        <span className="text-sm font-semibold">emisam</span>

                        <div className="flex items-center gap-4">
                            <span className="relative pb-1 font-medium">
                                Work
                                <span className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full ${c.primary}`} />
                            </span>
                            <span className={c.mutedFg}>About</span>
                            <span className={c.mutedFg}>Writing</span>
                        </div>
                    </div>

                    {/* Hero */}
                    <div className="space-y-3 px-5 pb-6 pt-3">
                        <h3 className="max-w-[16ch] text-[26px] font-semibold leading-[1.15] tracking-tight">
                            I design and build calm, useful software.
                        </h3>

                        <p className={`max-w-[36ch] text-xs leading-relaxed ${c.mutedFg}`}>
                            Product designer working with small teams on tools people use every day.
                        </p>

                        <div className="flex gap-2 pt-1">
                            <span className={`rounded-lg px-3.5 py-2 text-xs font-medium ${c.primary} ${c.primaryFg}`}>
                                See my work
                            </span>
                            <span className={`rounded-lg border px-3.5 py-2 text-xs font-medium ${c.primaryBorder}`}>
                                Get in touch
                            </span>
                        </div>
                    </div>

                    {/* Projects */}
                    <div className="grid grid-cols-5 gap-3 px-5 pb-5">
                        <div className={`col-span-3 overflow-hidden rounded-xl border ${c.card} ${c.cardFg} ${c.border}`}>
                            <div className={`relative h-24 ${c.primary}`}>
                                <span className={`absolute -right-4 -top-6 size-24 rounded-full opacity-80 ${c.accent}`} />
                                <span className={`absolute bottom-3 left-3 h-8 w-24 rounded-lg opacity-90 ${c.bg}`} />
                                <span className={`absolute bottom-3 left-[8.25rem] size-8 rounded-lg opacity-90 ${c.bg}`} />
                            </div>

                            <div className="space-y-1.5 p-3">
                                <p className="text-xs font-semibold">Ledger</p>
                                <p className={`text-[11px] leading-snug ${c.mutedFg}`}>
                                    A budgeting app for freelancers.
                                </p>
                                <div className="flex gap-1.5 pt-0.5">
                                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${c.secondary} ${c.secondaryFg}`}>
                                        Mobile
                                    </span>
                                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${c.secondary} ${c.secondaryFg}`}>
                                        Research
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="col-span-2 flex flex-col gap-3">
                            {["Fieldnotes", "Open Shelf"].map((name) => (
                                <div key={name} className={`flex-1 rounded-xl border p-3 ${c.card} ${c.cardFg} ${c.border}`}>
                                    <p className="text-xs font-semibold">{name}</p>
                                    <p className={`mt-1 text-[11px] ${c.mutedFg}`}>Case study</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
