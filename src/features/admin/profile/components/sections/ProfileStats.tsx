import {
    LuBriefcaseBusiness,
    LuLayers,
    LuCode,
    LuFileText,
} from "react-icons/lu";

import type { Profile } from "../../profile.types";

interface ProfileStatsProps {
    data: Profile;
}

const ProfileStats = ({ data }: ProfileStatsProps) => {
    const stats = [
        {
            label: "Experience",
            value: data.professionalInfo.totalExperience || "Not added",
            icon: LuBriefcaseBusiness,
        },
        {
            label: "Projects",
            value: data.totalProjects ? `${data.totalProjects}+` : "—",
            icon: LuLayers,
        },
        {
            label: "Specialization",
            value: data.professionalInfo.primarySpecialization || "Not added",
            icon: LuCode,
        },
        {
            label: "Resume",
            value: data.basicInfo.resumeUrl ? "Available" : "Not uploaded",
            icon: LuFileText,
            available: Boolean(data.basicInfo.resumeUrl),
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.label}
                        className="flex min-w-0 items-center gap-3 rounded-xl border border-border/70 bg-card p-3 transition-all hover:border-primary/40 hover:shadow-sm"
                    >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                            <Icon className="h-5 w-5" />
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">
                                {stat.label}
                            </p>

                            <p className="mt-1 truncate text-sm font-semibold">
                                {stat.available !== undefined ? (
                                    <span className="inline-flex items-center gap-2">
                                        <span
                                            className={`h-2 w-2 rounded-full ${stat.available
                                                ? "bg-emerald-500"
                                                : "bg-muted-foreground"
                                                }`}
                                        />
                                        {stat.value}
                                    </span>
                                ) : (
                                    stat.value
                                )}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ProfileStats;