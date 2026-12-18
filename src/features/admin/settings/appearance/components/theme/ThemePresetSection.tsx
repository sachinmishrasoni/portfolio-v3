"use client";

import { ArrowRight, Plus } from "lucide-react";

import ThemePresetCard from "./ThemePresetCard";
import { ThemePreset } from "../../themes/theme.types";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useDeleteThemeMutation } from "../../themes/hooks/theme.mutations";
import { useCallback } from "react";
import { toast } from "sonner";
import { alert } from "@/components/common/alert";

interface ThemePresetSectionProps {
    themes: ThemePreset[];
    selectedThemeId: string;
    onSelect: (themeId: string) => void;
}

export default function ThemePresetSection({
    themes,
    selectedThemeId,
    onSelect,
}: ThemePresetSectionProps) {
    const router = useRouter();

    const { mutateAsync: deleteTheme, isPending: isDeleting } = useDeleteThemeMutation();

    // Edit Theme
    const handleEdit = useCallback((theme: ThemePreset) => {
        router.push(`/admin/settings/themes/${theme.id}/edit`);
    }, [router]);

    // Delete Theme
    const handleDelete = useCallback(async (theme: ThemePreset) => {
        // Prevent deleting the selected theme
        if (theme.id === selectedThemeId) {
            toast.warning("You cannot delete the currently selected theme. Select another theme first.");
            return;
        }

        // Prevent deleting the default theme
        if (theme.isDefault) {
            toast.warning("Default theme cannot be deleted.");
            return;
        }

        const confirmed = await alert.confirm({
            title: "Delete Theme?",
            description: `Are you sure you want to delete "${theme.name}"? This action cannot be undone.`,
            confirmText: "Delete",
            cancelText: "Cancel",
        });

        if (!confirmed) return;

        try {
            await deleteTheme(theme.id);

            toast.success("Theme deleted successfully.");
        } catch (error) {
            console.error("Delete theme failed:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to delete theme."
            );
        }
    }, [deleteTheme, selectedThemeId]);

    return (
        <section className="overflow-hidden rounded-xl border bg-card text-card-foreground p-3 space-y-4">
            {/* Section Heading */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0">
                    <h2 className="text-base font-bold tracking-tight text-foreground">
                        Theme Presets
                    </h2>
                    <p className="text-xs text-muted-foreground">
                        Choose a pre-built theme or create your own.
                    </p>
                </div>
                <Button
                    size="sm"
                    variant="outline"
                    type="button"
                    onClick={() => router.push("/admin/settings/themes/create")}
                    startIcon={<Plus size={18} />}
                >
                    Create Theme
                </Button>
            </div>

            {/* Theme Preset Cards */}
            {themes.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-2">
                    {themes.map((theme) => (
                        <ThemePresetCard
                            key={theme.id}
                            theme={theme}
                            isSelected={selectedThemeId === theme.id}
                            onSelect={onSelect}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            onDuplicate={() => { }}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex min-h-32 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 p-5 text-center">
                    <p className="text-sm font-medium text-foreground">
                        No theme presets available
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Create your first theme preset to get started.
                    </p>
                </div>
            )}

            <div className="flex items-center justify-center">
                <Button
                    size="xs"
                    variant="secondary"
                    type="button"
                    onClick={() => router.push("/admin/settings/themes")}
                    endIcon={<ArrowRight size={18} />}
                    className="rounded-full"
                >
                    See All Themes Presets
                </Button>
            </div>
        </section>
    );
}