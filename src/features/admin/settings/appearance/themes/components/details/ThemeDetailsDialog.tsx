
"use client";

import type { ThemeColors, ThemePreset } from "../../theme.types";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

import { Badge } from "@/components/ui/badge";
import { FiStar } from "react-icons/fi";
import { formatDate } from "@/lib/utils/date.utils";

interface ThemeDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  theme: ThemePreset | null;
}

const colorGroups = [
  {
    title: "Brand Colors",
    keys: [
      "primary",
      "primaryForeground",
      "secondary",
      "secondaryForeground",
      "accent",
      "accentForeground",
    ],
  },
  {
    title: "Surface Colors",
    keys: [
      "background",
      "foreground",
      "card",
      "cardForeground",
      "popover",
      "popoverForeground",
      "muted",
      "mutedForeground",
    ],
  },
  {
    title: "Other Colors",
    keys: [
      "border",
      "input",
      "ring",
      "destructive",
      "destructiveForeground",
    ],
  },
] as const;

const formatColorName = (key: string) =>
  key.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase());

interface PalettePreviewProps {
  colors: ThemeColors;
}

const PalettePreview = ({ colors }: PalettePreviewProps) => (
  <div className="space-y-5">
    {colorGroups.map((group) => (
      <div key={group.title} className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {group.title}
        </h4>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {group.keys.map((key) => {
            const color = colors[key];

            return (
              <div
                key={key}
                className="flex min-w-0 items-center gap-3 rounded-lg border border-border p-2"
              >
                <span
                  className="size-8 shrink-0 rounded-md border border-border"
                  style={{ backgroundColor: color }}
                />

                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-foreground">
                    {formatColorName(key)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {color}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    ))}
  </div>
);

const DetailItem = ({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) => (
  <div className="space-y-1">
    <p className="text-xs text-muted-foreground">{label}</p>
    <div className="text-sm font-medium text-foreground">{value}</div>
  </div>
);

const ThemeDetailsDialog = ({
  open,
  onOpenChange,
  theme,
}: ThemeDetailsDialogProps) => {
  if (!theme) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        {/* className="max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto" */}
        {/* className="max-h-[90vh] overflow-y-auto sm:max-w-2xl" */}
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <DialogTitle>{theme.name}</DialogTitle>

            <Badge variant={theme.status ? "default" : "secondary"}>
              {theme.status ? "Active" : "Inactive"}
            </Badge>

            {theme.isDefault && (
              <Badge variant="outline" className="gap-1">
                <FiStar className="size-3 text-amber-500" />
                Default Theme
              </Badge>
            )}
          </div>

          <DialogDescription>
            View theme details and configured color palettes.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <section className="rounded-xl border border-border p-4">
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              Basic Information
            </h3>

            <div className="grid grid-cols-1 gap-4 grid-cols-2 md:grid-cols-3">
              <DetailItem
                label="Theme Name"
                value={theme.name}
              />

              <DetailItem
                label="Slug"
                value={theme.slug}
              />

              <DetailItem
                label="Status"
                value={theme.status ? "Active" : "Inactive"}
              />

              <DetailItem
                label="Default Theme"
                value={theme.isDefault ? "Yes" : "No"}
              />

              <div className="sm:col-span-2">
                <DetailItem
                  label="Description"
                  value={theme.description || "—"}
                />
              </div>
            </div>
          </section>

          {/* Color Configuration */}
          <section className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Color Configuration
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                View all configured colors for this theme.
              </p>
            </div>

            <Tabs defaultValue="light" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="light">
                  Light Mode
                </TabsTrigger>
                <TabsTrigger value="dark">
                  Dark Mode
                </TabsTrigger>
              </TabsList>

              <TabsContent value="light" className="mt-4">
                <PalettePreview colors={theme.light} />
              </TabsContent>

              <TabsContent value="dark" className="mt-4">
                <PalettePreview colors={theme.dark} />
              </TabsContent>
            </Tabs>
          </section>

          {/* Timestamps */}
          <section className="rounded-xl border border-border p-4">
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              Record Information
            </h3>

            <div className="grid grid-cols-1 gap-4 grid-cols-2">
              <DetailItem
                label="Created At"
                value={formatDate(theme.createdAt)}
              />

              <DetailItem
                label="Last Updated"
                value={formatDate(theme.updatedAt)}
              />
            </div>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ThemeDetailsDialog;
