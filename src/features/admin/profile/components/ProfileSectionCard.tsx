import type { ReactNode } from "react";
import { LuPencil } from "react-icons/lu";

import { Button } from "@/components/ui/button";

interface ProfileSectionCardProps {
    title: string;
    icon: ReactNode;
    description?: string;
    onEdit: () => void;
    children: ReactNode;
}

interface DetailItemProps {
    label: string;
    children: ReactNode;
    className?: string;
}

export const DetailItem = ({
    label,
    children,
    className = "",
}: DetailItemProps) => (
    <div className={`min-w-0 rounded-xl border border-border/70 bg-background/40 px-4 py-3 ${className}`}>
        <p className="mb-1 text-xs font-medium text-muted-foreground">
            {label}
        </p>

        <div className="break-words text-sm font-semibold text-foreground">
            {children || (
                <span className="font-normal text-muted-foreground">
                    Not provided
                </span>
            )}
        </div>
    </div>
);

const ProfileSectionCard = ({
    title,
    icon,
    description,
    onEdit,
    children,
}: ProfileSectionCardProps) => {
    return (
        <section className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-colors hover:border-primary/30">
            <div className="flex items-start justify-between gap-3 border-b border-border/60 px-4 py-4 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/10">
                        {icon}
                    </div>

                    <div className="min-w-0">
                        <h3 className="font-semibold tracking-tight">
                            {title}
                        </h3>

                        {description && (
                            <p className="mt-0.5 text-xs text-muted-foreground">
                                {description}
                            </p>
                        )}
                    </div>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={onEdit}
                    // className="gap-2 rounded-lg border-primary/60 text-primary hover:bg-primary/10 hover:text-primary"
                    className="shrink-0"
                >
                    <LuPencil className="h-3.5 w-3.5" />
                    {/* Edit */}
                </Button>
            </div>

            <div className="p-4 sm:p-4">
                {children}
            </div>
        </section>
    );
};

export default ProfileSectionCard;