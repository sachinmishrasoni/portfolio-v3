"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useFormContext } from "react-hook-form";
import { Lock, Moon, Sun } from "lucide-react";

import type { AppearanceSettings } from "@/features/admin/settings/appearance/appearance.types";

type PreviewMode = "light" | "dark";

// Preview colors are exposed as --pv-* variables, so the markup below
// stays readable and never touches the admin page's own theme.
const c = {
  bg: "bg-[var(--pv-background)]",
  fg: "text-[color:var(--pv-foreground)]",
  card: "bg-[var(--pv-card)]",
  cardFg: "text-[color:var(--pv-card-foreground)]",
  popover: "bg-[var(--pv-popover)]",
  popoverFg: "text-[color:var(--pv-popover-foreground)]",
  muted: "bg-[var(--pv-muted)]",
  mutedFg: "text-[color:var(--pv-muted-foreground)]",
  primary: "bg-[var(--pv-primary)]",
  primaryFg: "text-[color:var(--pv-primary-foreground)]",
  primaryBorder:
    "border-[color:color-mix(in_srgb,var(--pv-primary)_45%,transparent)]",
  secondary: "bg-[var(--pv-secondary)]",
  secondaryFg: "text-[color:var(--pv-secondary-foreground)]",
  accent: "bg-[var(--pv-accent)]",
  accentFg: "text-[color:var(--pv-accent-foreground)]",
  border: "border-[color:var(--pv-border)]",
  input: "bg-[var(--pv-input)]",
  destructive: "bg-[var(--pv-destructive)]",
  destructiveFg:
    "text-[color:var(--pv-destructive-foreground,var(--pv-primary-foreground))]",
  destructiveText: "text-[color:var(--pv-destructive)]",
  destructiveTint:
    "bg-[color-mix(in_srgb,var(--pv-destructive)_12%,var(--pv-card))]",
  ring: "shadow-[0_0_0_2px_var(--pv-card),0_0_0_4px_var(--pv-ring)]",
};

const VARIABLES = [
  "background", "foreground", "card", "cardForeground", "popover",
  "popoverForeground", "muted", "mutedForeground", "primary",
  "primaryForeground", "secondary", "secondaryForeground", "accent",
  "accentForeground", "border", "input", "ring", "destructive",
  "destructiveForeground",
] as const;

const PALETTE = [
  "background", "foreground", "card", "muted",
  "primary", "secondary", "accent", "border",
  "input", "ring", "mutedForeground", "destructive",
] as const;

const toKebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

const MODES: { value: PreviewMode; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light mode", icon: Sun },
  { value: "dark", label: "Dark mode", icon: Moon },
];

const MODE_LABEL = { light: "Light", dark: "Dark", system: "System" } as const;

function GroupLabel({ children }: { children: React.ReactNode }) {
  return <p className={`mb-1.5 text-[11px] ${c.mutedFg}`}>{children}</p>;
}

export default function AppearancePreview() {
  const { watch } = useFormContext<AppearanceSettings>();

  const activeTheme = watch("activeTheme");
  const defaultMode = watch("defaultMode");

  const [systemDark, setSystemDark] = useState(false);
  const [override, setOverride] = useState<PreviewMode | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemDark(media.matches);

    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    media.addEventListener("change", onChange);

    return () => media.removeEventListener("change", onChange);
  }, []);

  // Picking a new site default resets the local preview toggle
  useEffect(() => {
    setOverride(null);
  }, [defaultMode]);

  const baseMode: PreviewMode =
    defaultMode === "dark" || (defaultMode === "system" && systemDark)
      ? "dark"
      : "light";

  const mode = override ?? baseMode;
  const colors = activeTheme?.[mode];

  const previewVars = colors
    ? (Object.fromEntries(
      VARIABLES.flatMap((key) =>
        colors[key] ? [[`--pv-${toKebab(key)}`, colors[key]]] : []
      )
    ) as CSSProperties)
    : undefined;

  const fade =
    "transition-colors duration-300 motion-reduce:transition-none";

  return (
    <div className="overflow-hidden rounded-xl border bg-card text-card-foreground">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-4 pt-4">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold">Preview</h3>
          <p className="truncate text-xs text-muted-foreground">
            {activeTheme
              ? `${activeTheme.name ?? activeTheme.id} theme`
              : "No theme selected"}
          </p>
        </div>

        <div
          role="group"
          aria-label="Preview mode"
          className="inline-flex shrink-0 items-center rounded-full border bg-muted p-0.5"
        >
          {MODES.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-label={label}
              title={label}
              aria-pressed={mode === value}
              onClick={() => setOverride(value)}
              className={`flex size-7 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${mode === value
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
                }`}
            >
              <Icon className="size-3.5" />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6 p-4">
        {!colors || !previewVars ? (
          <div className="flex min-h-72 items-center justify-center rounded-lg border border-dashed px-6 text-center text-sm text-muted-foreground">
            Pick a theme on the left to see how your site will look.
          </div>
        ) : (
          <>
            <div style={previewVars} className="space-y-6">
              {/* Browser window */}
              <div
                aria-hidden="true"
                className={`overflow-hidden rounded-2xl border shadow-sm ${fade} ${c.bg} ${c.fg} ${c.border}`}
              >
                {/* Window bar */}
                <div
                  className={`flex items-center gap-3 border-b px-3.5 py-2.5 ${fade} ${c.muted} ${c.border}`}
                >
                  <div className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="size-2.5 rounded-full bg-[#febc2e]" />
                    <span className="size-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <div
                    className={`flex flex-1 items-center gap-1.5 truncate rounded-full border px-3 py-1 text-[11px] ${fade} ${c.bg} ${c.mutedFg} ${c.border}`}
                  >
                    <Lock className="size-3 shrink-0" />
                    yoursite.com
                  </div>
                </div>

                <div className="relative overflow-hidden">
                  {/* Soft curve behind the hero */}
                  <svg
                    viewBox="0 0 200 200"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute right-0 top-0 h-72 w-3/5 fill-[var(--pv-primary)] opacity-[0.14]"
                  >
                    <path d="M200 10 C 140 50, 150 130, 40 200 L200 200 Z" />
                  </svg>

                  <div className="relative">
                    {/* Nav */}
                    <div className="flex items-center justify-between px-5 py-4 text-xs">
                      <span className="text-sm font-semibold">emisam</span>
                      <div className="flex items-center gap-4">
                        <span className="relative pb-1 font-medium">
                          Work
                          <span
                            className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full ${c.primary}`}
                          />
                        </span>
                        <span className={c.mutedFg}>About</span>
                        <span className={c.mutedFg}>Writing</span>
                      </div>
                    </div>

                    {/* Hero */}
                    <div className="space-y-3 px-5 pb-6 pt-3">
                      <h4 className="max-w-[16ch] text-[26px] font-semibold leading-[1.15] tracking-tight">
                        I design and build calm, useful software.
                      </h4>
                      <p
                        className={`max-w-[36ch] text-xs leading-relaxed ${c.mutedFg}`}
                      >
                        Product designer working with small teams on tools
                        people use every day.
                      </p>
                      <div className="flex gap-2 pt-1">
                        <span
                          className={`rounded-lg px-3.5 py-2 text-xs font-medium ${fade} ${c.primary} ${c.primaryFg}`}
                        >
                          See my work
                        </span>
                        <span
                          className={`rounded-lg border px-3.5 py-2 text-xs font-medium ${c.primaryBorder}`}
                        >
                          Get in touch
                        </span>
                      </div>
                    </div>

                    {/* Projects */}
                    <div className="grid grid-cols-5 gap-3 px-5 pb-5">
                      <div
                        className={`col-span-3 overflow-hidden rounded-xl border ${fade} ${c.card} ${c.cardFg} ${c.border}`}
                      >
                        <div className={`relative h-24 ${fade} ${c.primary}`}>
                          <span
                            className={`absolute -right-4 -top-6 size-24 rounded-full opacity-80 ${c.accent}`}
                          />
                          <span
                            className={`absolute bottom-3 left-3 h-8 w-24 rounded-lg opacity-90 ${c.bg}`}
                          />
                          <span
                            className={`absolute bottom-3 left-[8.25rem] size-8 rounded-lg opacity-90 ${c.bg}`}
                          />
                        </div>
                        <div className="space-y-1.5 p-3">
                          <p className="text-xs font-semibold">Ledger</p>
                          <p className={`text-[11px] leading-snug ${c.mutedFg}`}>
                            A budgeting app for freelancers.
                          </p>
                          <div className="flex gap-1.5 pt-0.5">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${c.secondary} ${c.secondaryFg}`}
                            >
                              Mobile
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${c.secondary} ${c.secondaryFg}`}
                            >
                              Research
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="col-span-2 flex flex-col gap-3">
                        {["Fieldnotes", "Open Shelf"].map((name) => (
                          <div
                            key={name}
                            className={`flex-1 rounded-xl border p-3 ${fade} ${c.card} ${c.cardFg} ${c.border}`}
                          >
                            <p className="text-xs font-semibold">{name}</p>
                            <p className={`mt-1 text-[11px] ${c.mutedFg}`}>
                              Case study
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* UI components */}
              <section>
                <div className="mb-2">
                  <h4 className="text-sm font-semibold">UI components</h4>
                  <p className="text-xs text-muted-foreground">
                    How common elements look in {mode} mode.
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className={`space-y-4 rounded-xl border p-4 ${fade} ${c.bg} ${c.fg} ${c.border}`}
                >
                  <div>
                    <GroupLabel>Buttons</GroupLabel>
                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium ${c.primary} ${c.primaryFg}`}
                      >
                        Primary
                      </span>
                      <span
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium ${c.secondary} ${c.secondaryFg}`}
                      >
                        Secondary
                      </span>
                      <span
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${c.border}`}
                      >
                        Outline
                      </span>
                      <span
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium ${c.destructive} ${c.destructiveFg}`}
                      >
                        Delete
                      </span>
                    </div>
                  </div>

                  <div>
                    <GroupLabel>Inputs</GroupLabel>
                    <div className="grid grid-cols-2 gap-3">
                      <div
                        className={`rounded-lg border px-2.5 py-1.5 text-xs ${c.input} ${c.border} ${c.mutedFg}`}
                      >
                        Your name
                      </div>
                      <div
                        className={`rounded-lg border px-2.5 py-1.5 text-xs ${c.input} ${c.border} ${c.ring}`}
                      >
                        you@email.com
                      </div>
                    </div>
                  </div>

                  <div>
                    <GroupLabel>Badges</GroupLabel>
                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${c.primary} ${c.primaryFg}`}
                      >
                        New
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${c.secondary} ${c.secondaryFg}`}
                      >
                        Draft
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${c.accent} ${c.accentFg}`}
                      >
                        Featured
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${c.border}`}
                      >
                        Archived
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-5 gap-3">
                    <div className="col-span-3">
                      <GroupLabel>Alert</GroupLabel>
                      <div
                        className={`rounded-lg px-3 py-2 ${c.destructiveTint} ${c.destructiveText}`}
                      >
                        <p className="text-xs font-semibold">Message not sent</p>
                        <p className="text-[11px]">
                          That email address looks incomplete.
                        </p>
                      </div>
                    </div>

                    <div className="col-span-2">
                      <GroupLabel>Menu</GroupLabel>
                      <div
                        className={`rounded-lg border p-1 text-[11px] shadow-sm ${c.popover} ${c.popoverFg} ${c.border}`}
                      >
                        <div
                          className={`rounded-md px-2 py-1 ${c.accent} ${c.accentFg}`}
                        >
                          Edit
                        </div>
                        <div className="px-2 py-1">Duplicate</div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Color palette */}
            <section>
              <div className="mb-3">
                <h4 className="text-sm font-semibold">Color palette</h4>
                <p className="text-xs text-muted-foreground">
                  Colors in {mode} mode.
                </p>
              </div>

              <div className="grid grid-cols-4 gap-x-2 gap-y-3">
                {PALETTE.map((key) => (
                  <div key={key} className="min-w-0">
                    <div
                      className="h-9 rounded-md border"
                      style={{ background: colors[key] }}
                    />
                    <p className="mt-1 truncate text-[11px] font-medium">
                      {toKebab(key)}
                    </p>
                    <p
                      className="truncate text-[10px] text-muted-foreground"
                      title={colors[key]}
                    >
                      {colors[key]}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <p className="text-xs text-muted-foreground">
              Visitors see{" "}
              <span className="font-medium text-foreground">
                {MODE_LABEL[defaultMode as keyof typeof MODE_LABEL] ?? "Light"}
              </span>{" "}
              mode first, unless they switch it from the header.
            </p>
          </>
        )}
      </div>
    </div>
  );
}