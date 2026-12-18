
import { FiCheckCircle } from "react-icons/fi";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SuccessStateProps {
    title?: string;
    message?: string;
    action?: {
        label: string;
        onClick: () => void;
    };
    className?: string;
}

export function SuccessState({
    title = "Operation successful",
    message = "Your request has been completed successfully.",
    action,
    className,
}: SuccessStateProps) {
    return (
        <div
            className={cn(
                "flex min-h-[300px] flex-col items-center justify-center gap-3 text-center",
                className
            )}
            role="status"
        >
            <FiCheckCircle className="h-8 w-8 text-green-600" />

            <div className="space-y-1">
                <h3 className="text-sm font-semibold">
                    {title}
                </h3>

                <p className="text-sm text-muted-foreground">
                    {message}
                </p>
            </div>

            {action && (
                <Button
                    type="button"
                    size="sm"
                    onClick={action.onClick}
                >
                    {action.label}
                </Button>
            )}
        </div>
    );
}

export default SuccessState;
