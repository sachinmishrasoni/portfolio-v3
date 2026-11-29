import {
    LuUserRound,
    LuFileText,
    LuEye,
    LuExternalLink,
} from "react-icons/lu";

import ProfileSectionCard, {
    DetailItem,
} from "../ProfileSectionCard";

import type { BasicInfo } from "../../profile.types";

interface BasicInformationProps {
    data: BasicInfo;
    onEdit: () => void;
}

const BasicInformation = ({
    data,
    onEdit,
}: BasicInformationProps) => {
    return (
        <ProfileSectionCard
            title="Basic Information"
            description="Your personal details and contact information."
            icon={<LuUserRound className="h-5 w-5" />}
            onEdit={onEdit}
        >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <DetailItem label="Full Name">
                    {data?.fullName}
                </DetailItem>

                <DetailItem label="Display Name">
                    {data?.displayName}
                </DetailItem>

                <DetailItem label="Email Address">
                    {data?.email}
                </DetailItem>

                <DetailItem label="Phone Number">
                    {data?.phone}
                </DetailItem>

                <DetailItem label="Location">
                    {data?.location}
                </DetailItem>

                <DetailItem label="Date of Birth (Optional)">
                    {data?.dateOfBirth || "Not provided"}
                </DetailItem>

                <DetailItem label="Profile Image">
                    {data?.profileImage ? (
                        <a
                            href={data?.profileImage}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 text-primary hover:underline"
                        >
                            <img
                                src={data?.profileImage}
                                alt="Profile"
                                className="h-8 w-8 rounded-lg object-cover"
                            />
                            View Image
                            <LuExternalLink className="h-3.5 w-3.5" />
                        </a>
                    ) : (
                        "Not uploaded"
                    )}
                </DetailItem>

                <DetailItem label="Resume">
                    {data?.resumeUrl ? (
                        <div className="flex min-w-0 items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-500">
                                    <LuFileText className="h-4 w-4" />
                                </div>

                                <div className="min-w-0">
                                    <p className="truncate text-xs font-semibold">
                                        {data?.resumeFileName || "Resume.pdf"}
                                    </p>

                                    {data?.resumeFileSize && (
                                        <p className="text-[10px] font-normal text-muted-foreground">
                                            {data?.resumeFileSize}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <a
                                href={data?.resumeUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="View resume"
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary transition hover:bg-primary/25"
                            >
                                <LuEye className="h-4 w-4" />
                            </a>
                        </div>
                    ) : (
                        "Not uploaded"
                    )}
                </DetailItem>
            </div>
        </ProfileSectionCard>
    );
};

export default BasicInformation;