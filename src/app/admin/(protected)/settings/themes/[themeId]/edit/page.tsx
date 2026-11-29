
"use client";

import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "@/components/common/PageHeader";
import AsyncContent from "@/components/common/AsyncContent";

import ThemeForm from "@/features/admin/settings/appearance/themes/components/forms/ThemeForm";

import type { CreateThemePresetInput } from "@/features/admin/settings/appearance/themes/theme.types";
import { useUpdateThemeMutation } from "@/features/admin/settings/appearance/themes/hooks/theme.mutations";
import { useThemeQuery } from "@/features/admin/settings/appearance/themes/hooks/theme.queries";

const EditThemePage = () => {
    const router = useRouter();
    const { themeId } = useParams<{ themeId: string }>();

    const {
        data: theme,
        isLoading,
        isError,
        error,
        refetch,
    } = useThemeQuery(themeId);

    const { mutateAsync: updateThemeAsync } = useUpdateThemeMutation();

    // Handle form submission
    const handleFormSubmit = async (values: CreateThemePresetInput) => {
        try {
            await updateThemeAsync({
                themeId,
                payload: values,
            });

            toast.success("Theme updated successfully!");
            router.push("/admin/settings/themes");
        } catch (error) {
            console.error("Error updating theme:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to update theme."
            );
        }
    };

    return (
        <AsyncContent
            isLoading={isLoading}
            isError={isError}
            error={error}
            isEmpty={!theme}
            onRetry={() => refetch()}
            loadingMessage="Loading theme..."
            emptyMessage="Theme not found."
        >
            {theme && (
                <div className="space-y-6">
                    <PageHeader
                        title="Edit Theme"
                        description="Update your theme preset details and color configurations."
                    />

                    <ThemeForm
                        initialData={theme}
                        onSubmit={handleFormSubmit}
                        onCancel={() => router.back()}
                    />
                </div>
            )}
        </AsyncContent>
    );
};

export default EditThemePage;
