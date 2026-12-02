
"use client";

import { RotateCcw, Save } from "lucide-react";

import { Button } from "@/components/ui/button";

interface AppearanceActionsProps {
    onReset: () => void;
    onCancel: () => void;
    onSave: () => void;
    isSaving?: boolean;
    isDirty?: boolean;
}

const AppearanceActions = ({
    onReset,
    onCancel,
    onSave,
    isSaving = false,
    isDirty = true,
}: AppearanceActionsProps) => {
    return (
        <div className="sticky bottom-0 z-20 flex flex-col-reverse gap-3 border-t border-border bg-background/95 py-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">

            {/* Reset */}
            <Button
                type="button"
                variant="outline"
                onClick={onReset}
                disabled={isSaving}
            >
                <RotateCcw size={17} />
                Reset to Default
            </Button>

            {/* Right Actions */}
            <div className="flex items-center justify-end gap-3">
                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    disabled={isSaving}
                >
                    Cancel
                </Button>

                <Button
                    type="button"
                    onClick={onSave}
                    disabled={isSaving || !isDirty}
                >
                    <Save size={17} />
                    {isSaving ? "Saving..." : "Save Changes"}
                </Button>
            </div>
        </div>
    );
};

export default AppearanceActions;
