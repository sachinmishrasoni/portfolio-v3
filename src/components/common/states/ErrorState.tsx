
import { FiAlertCircle } from "react-icons/fi";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ErrorStateProps {
    title?: string;
    message?: string;
    onRetry?: () => void;
    className?: string;
}

export function ErrorState({
    title = "Something went wrong",
    message = "Unable to load data. Please try again.",
    onRetry,
    className,
}: ErrorStateProps) {
    return (
        <div
            className={cn(
                "flex min-h-[300px] flex-col items-center justify-center gap-3 text-center",
                className
            )}
            role="alert"
        >
            <FiAlertCircle className="h-8 w-8 text-destructive" />

            <div className="space-y-1">
                <h3 className="text-sm font-semibold">
                    {title}
                </h3>

                <p className="text-sm text-muted-foreground">
                    {message}
                </p>
            </div>

            {onRetry && (
                <Button
                    type="button"
                    size="sm"
                    onClick={onRetry}
                >
                    Try Again
                </Button>
            )}
        </div>
    );
}

export default ErrorState;
