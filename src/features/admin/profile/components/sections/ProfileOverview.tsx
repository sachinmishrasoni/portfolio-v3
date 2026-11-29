import {
    LuUserRound,
    LuMail,
    LuMapPin,
    LuEye,
    LuGithub,
    LuLinkedin,
    LuGlobe,
} from "react-icons/lu";

import type { Profile } from "../../profile.types";

interface ProfileOverviewProps {
    data: Profile;
}

const ProfileOverview = ({ data }: ProfileOverviewProps) => {
    const initials = data.basicInfo.fullName
        ?.split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((name) => name[0])
        .join("")
        .toUpperCase();

    return (
        <section className="relative isolate overflow-hidden rounded-2xl border border-primary/30 bg-card shadow-sm">
            <div className="absolute -right-20 -top-36 -z-10 h-80 w-80 rounded-full bg-primary/30 blur-3xl" />
            <div className="absolute right-1/3 top-0 -z-10 h-48 w-64 rounded-full bg-violet-600/15 blur-3xl" />

            <div className="flex flex-col gap-6 p-5 sm:p-7 lg:flex-row lg:items-center">
                <div className="relative mx-auto shrink-0 lg:mx-0">
                    <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-primary bg-primary/15 text-3xl font-bold text-primary shadow-lg shadow-primary/20 sm:h-32 sm:w-32">
                        {data.basicInfo.profileImage ? (
                            <img
                                src={data.basicInfo.profileImage}
                                alt={data.basicInfo.fullName || "Profile"}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            initials || <LuUserRound className="h-12 w-12" />
                        )}
                    </div>

                    <span className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-primary text-white">
                        <LuUserRound className="h-4 w-4" />
                    </span>
                </div>

                <div className="min-w-0 flex-1 text-center lg:text-left">
                    <div className="mb-2 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-500">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Profile Complete
                        </span>
                    </div>

                    <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                        {data.basicInfo.fullName || "Your Name"}
                    </h2>

                    <p className="mt-1 text-sm font-medium text-muted-foreground sm:text-base">
                        {data.professionalInfo.professionalTitle || "Professional Title"}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
                        <span className="flex items-center gap-2 text-xs text-muted-foreground">
                            <LuMail className="h-4 w-4 shrink-0 text-primary" />
                            {data.basicInfo.email || "Email not added"}
                        </span>

                        <span className="hidden h-4 w-px bg-border sm:block" />

                        <span className="flex items-center gap-2 text-xs text-muted-foreground">
                            <LuMapPin className="h-4 w-4 shrink-0 text-primary" />
                            {data.basicInfo.location || "Location not added"}
                        </span>
                    </div>
                </div>

                <div className="flex shrink-0 flex-col items-center gap-3 lg:items-end">
                    <div className="flex items-center gap-2">
                        {data.socialInfo.github && (
                            <a
                                href={data.socialInfo.github}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="GitHub"
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/70 bg-background/40 text-muted-foreground transition hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                            >
                                <LuGithub className="h-5 w-5" />
                            </a>
                        )}

                        {data.socialInfo.linkedin && (
                            <a
                                href={data.socialInfo.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/70 bg-background/40 text-muted-foreground transition hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                            >
                                <LuLinkedin className="h-5 w-5" />
                            </a>
                        )}

                        {data.socialInfo.portfolio && (
                            <a
                                href={data.socialInfo.portfolio}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Portfolio website"
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/70 bg-background/40 text-muted-foreground transition hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                            >
                                <LuGlobe className="h-5 w-5" />
                            </a>
                        )}
                    </div>

                    {data.basicInfo.resumeUrl ? (
                        <a
                            href={data.basicInfo.resumeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-primary bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:bg-primary/90"
                        >
                            <LuEye className="h-4 w-4" />
                            View Resume
                        </a>
                    ) : (
                        <span className="inline-flex h-11 items-center gap-2 rounded-xl border border-border px-5 text-sm text-muted-foreground">
                            <LuEye className="h-4 w-4" />
                            Resume Not Uploaded
                        </span>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ProfileOverview;
