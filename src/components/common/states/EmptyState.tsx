
import { FiInbox } from "react-icons/fi";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
    title?: string;
    message?: string;
    action?: {
        label: string;
        onClick: () => void;
    };
    className?: string;
}

export function EmptyState({
    title = "No data found",
    message = "There are no records available to display.",
    action,
    className,
}: EmptyStateProps) {
    return (
        <div
            className={cn(
                "flex min-h-[300px] flex-col items-center justify-center gap-3 text-center",
                className
            )}
        >
            <FiInbox className="h-8 w-8 text-muted-foreground" />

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

export default EmptyState;
