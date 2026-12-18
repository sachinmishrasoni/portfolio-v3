
import type { ReactNode } from "react";

import { LoadingState } from "./LoadingState";
import { ErrorState } from "./ErrorState";
import { EmptyState } from "./EmptyState";

interface AsyncStateProps {
    isLoading?: boolean;
    isError?: boolean;
    isEmpty?: boolean;

    error?: { message?: string } | null;

    loadingMessage?: string;
    errorMessage?: string;
    emptyMessage?: string;

    onRetry?: () => void;

    emptyAction?: {
        label: string;
        onClick: () => void;
    };

    className?: string;
    children?: ReactNode;
}

export function AsyncState({
    isLoading = false,
    isError = false,
    isEmpty = false,
    error,
    loadingMessage,
    errorMessage,
    emptyMessage,
    onRetry,
    emptyAction,
    className,
    children,
}: AsyncStateProps) {

    if (isLoading) {
        return (
            <LoadingState
                message={loadingMessage}
                className={className}
            />
        );
    }

    if (isError) {
        return (
            <ErrorState
                message={errorMessage || error?.message}
                onRetry={onRetry}
                className={className}
            />
        );
    }

    if (isEmpty) {
        return (
            <EmptyState
                message={emptyMessage}
                action={emptyAction}
                className={className}
            />
        );
    }

    return <>{children}</>;
}

export default AsyncState;
