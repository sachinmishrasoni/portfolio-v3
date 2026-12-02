"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CiImport } from "react-icons/ci";

import PageHeader from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import ThemeForm from "@/features/admin/settings/appearance/themes/components/forms/ThemeForm";
import { useCreateThemeMutation } from "@/features/admin/settings/appearance/themes/hooks/theme.mutations";
import type { CreateThemePresetInput } from "@/features/admin/settings/appearance/themes/theme.types";

const CreateThemePage = () => {
    const router = useRouter();

    const [isImportOpen, setIsImportOpen] = useState(false);

    const { mutateAsync: createThemeAsync } = useCreateThemeMutation();

    const handleCreateTheme = async (values: CreateThemePresetInput) => {
        try {
            await createThemeAsync(values);

            toast.success("Theme created successfully!");
            router.push("/admin/settings/themes");
        } catch (error) {
            console.error("Error creating theme:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to create theme."
            );
        }
    };

    const handleCancel = () => {
        router.back();
    };

    return (
        <div className="space-y-6">
            <PageHeader
                title="Create Theme Preset"
                description="Create and customize a new theme for your portfolio."
                actions={
                    <Button
                        type="button"
                        variant="outline"
                        startIcon={<CiImport />}
                        onClick={() => setIsImportOpen(true)}
                    >
                        Import JSON
                    </Button>
                }
            />

            <ThemeForm
                onSubmit={handleCreateTheme}
                onCancel={handleCancel}
                isImportOpen={isImportOpen}
                onImportOpenChange={setIsImportOpen}
            />
        </div>
    );
};

export default CreateThemePage;