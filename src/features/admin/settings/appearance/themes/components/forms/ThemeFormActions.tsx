
"use client";

import { FiRefreshCcw, FiSave } from "react-icons/fi";

import { Button } from "@/components/ui/button";

interface ThemeFormActionsProps {
    isSubmitting: boolean;
    isEdit?: boolean;
    onReset: () => void;
    onCancel?: () => void;
    submitLabel?: string;
    formId?: string;
}

const ThemeFormActions = ({
    isSubmitting,
    isEdit = false,
    onReset,
    onCancel,
    submitLabel,
    formId = "theme-form",
}: ThemeFormActionsProps) => {
    const buttonLabel = submitLabel ?? (isEdit ? "Save Changes" : "Create Theme");

    // className="sticky bottom-0 z-20 flex flex-col-reverse gap-3 border-t border-border bg-background/95 py-4 backdrop-blur sm:flex-row sm:justify-end"
    return (
        <div className="sticky bottom-0 z-30 flex w-full flex-col-reverse gap-3 border-t border-border bg-background/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
            {/* Left Action */}
            <Button
                type="button"
                variant="outline"
                onClick={onReset}
                disabled={isSubmitting}
                startIcon={<FiRefreshCcw className="mr-2" />}
            >
                Reset Form
            </Button>

            {/* Right Actions */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                {onCancel && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </Button>
                )}

                <Button
                    type="submit"
                    form={formId}
                    disabled={isSubmitting}
                    loading={isSubmitting}
                    loadingText="Saving..."
                    startIcon={<FiSave className="mr-2" />}
                >
                    {buttonLabel}
                </Button>
            </div>
        </div>
    );
};

export default ThemeFormActions;
