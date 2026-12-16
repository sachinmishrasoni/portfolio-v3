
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

const AppearanceActions = ({ onReset, onCancel, onSave, isSaving = false, isDirty = true }: AppearanceActionsProps) => {
    return (
        <div className="sticky bottom-0 z-20 flex flex-col gap-3 border-t border-border bg-background/95 py-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">

            {/* Reset */}
            <Button
                type="button"
                variant="outline"
                onClick={onReset}
                disabled={isSaving}
                className="hidden sm:inline-flex"
            >
                <RotateCcw size={17} />
                Reset to Default
            </Button>

            {/* Right Actions */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                    type="button"
                    onClick={onSave}
                    disabled={isSaving || !isDirty}
                    className="w-full sm:w-auto"
                >
                    <Save size={17} />
                    {isSaving ? "Saving..." : "Save Changes"}
                </Button>

                <div className="grid grid-cols-2 gap-3 sm:flex sm:order-first">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onReset}
                        disabled={isSaving}
                        className="sm:hidden"
                    >
                        <RotateCcw size={17} />
                        Reset
                    </Button>

                    <Button
                        type="button"
                        variant="outline"
                        onClick={onCancel}
                        disabled={isSaving}
                        className="w-full sm:w-auto"
                    >
                        Cancel
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default AppearanceActions;
