
import { FiLoader } from "react-icons/fi";
import { cn } from "@/lib/utils";

interface LoadingStateProps {
    message?: string;
    className?: string;
}

export function LoadingState({
    message = "Loading...",
    className,
}: LoadingStateProps) {
    return (
        <div
            className={cn(
                "flex min-h-[300px] flex-col items-center justify-center gap-3 text-center",
                className
            )}
            role="status"
            aria-live="polite"
        >
            <FiLoader className="h-6 w-6 animate-spin text-primary" />

            <p className="text-sm text-muted-foreground">
                {message}
            </p>
        </div>
    );
}

export default LoadingState;
