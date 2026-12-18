
"use client";

import { useCallback, useMemo, useState } from "react";
import type { ColDef, ICellRendererParams } from "ag-grid-community";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FiCheckCircle, FiStar } from "react-icons/fi";

import {
    DataTable,
    createActionColumn,
} from "@/components/common/DataTable";

import { alert } from "@/components/common/alert";
import { Badge } from "@/components/ui/badge";

import type { ThemePreset } from "../../theme.types";
// import { useDeleteTheme } from "../../hooks/themes.mutations";
import { formatDate } from "@/lib/utils/date.utils";
import { useDeleteThemeMutation } from "../../hooks/theme.mutations";
import { useAppearanceSettings } from "../../../hooks/useAppearanceSettings";
import ThemeColorCell from "./cells/ThemeColorCell";
import ThemeStatusCell from "./cells/ThemeStatusCell";
import DefaultThemeCell from "./cells/DefaultThemeCell";
import ThemeDetailsDialog from "../details/ThemeDetailsDialog";

interface ThemeListProps {
    themes: ThemePreset[];
    loading: boolean;
}

interface ModalState {
    open: boolean;
    data: ThemePreset | null;
}

const ThemeList = ({ themes, loading }: ThemeListProps) => {
    const router = useRouter();

    const [detailsModal, setDetailsModal] = useState<ModalState>({
        open: false,
        data: null,
    });

    const { mutateAsync: deleteTheme, isPending: isDeleting } = useDeleteThemeMutation();
    const { data: settings } = useAppearanceSettings();
    const selectedThemeId = settings?.appearance.activeThemeId ?? "";

    // View Theme
    const handleView = useCallback((theme: ThemePreset) => {
        setDetailsModal({ open: true, data: theme });
    }, [router]);

    // Edit Theme
    const handleEdit = useCallback(
        (theme: ThemePreset) => {
            router.push(
                `/admin/settings/themes/${theme.id}/edit`
            );
        },
        [router]
    );

    // Delete Theme
    const handleDelete = useCallback(
        async (theme: ThemePreset) => {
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
        },
        [deleteTheme, selectedThemeId]
    );

    // Add Theme
    const handleAdd = useCallback(() => {
        router.push("/admin/settings/themes/create");
    }, [router]);

    // Filter
    const handleFilter = useCallback(() => {
        console.log("Open theme filters");
    }, []);

    // Table Columns
    const columns = useMemo<ColDef<ThemePreset>[]>(
        () => [
            {
                headerName: "Theme Name",
                field: "name",
                minWidth: 180,
                flex: 1,
            },
            {
                headerName: "Slug",
                field: "slug",
                minWidth: 140,
                flex: 0.8,
            },
            {
                headerName: "Color Preview",
                minWidth: 180,
                flex: 1,
                cellRenderer: ThemeColorCell,
                autoHeight: true,
                sortable: false,
                filter: false,
            },
            {
                headerName: "Status",
                field: "status",
                minWidth: 110,
                flex: 0.7,
                cellRenderer: ThemeStatusCell,
            },
            {
                headerName: "Default",
                field: "isDefault",
                minWidth: 110,
                flex: 0.7,
                cellRenderer: DefaultThemeCell,
            },
            {
                headerName: "Created Date",
                field: "createdAt",
                minWidth: 140,
                flex: 0.8,
                cellRenderer: ({ value }: ICellRendererParams<ThemePreset, Date | undefined>) => formatDate(value),
            },
            createActionColumn({
                onView: handleView,
                onEdit: handleEdit,
                onDelete: handleDelete,
                showView: true,
                showEdit: true,
                showDelete: true,
            }),
        ],
        [handleView, handleEdit, handleDelete]
    );

    return (
        <>
            <DataTable<ThemePreset>
                title="Theme Management"
                columns={columns}
                data={themes}
                toolbar={{
                    addButtonLabel: "Add Theme",
                    searchPlaceholder: "Search themes...",
                    onAdd: handleAdd,
                    onFilterClick: handleFilter,
                }}
                loading={loading || isDeleting}
            />

            <ThemeDetailsDialog
                open={detailsModal.open}
                onOpenChange={(open) =>
                    setDetailsModal((previous) => ({
                        open,
                        data: open ? previous.data : null,
                    }))
                }
                theme={detailsModal.data}
            />
        </>
    );
};

export default ThemeList;
