import {
    LuShare2,
    LuGithub,
    LuLinkedin,
    LuGlobe,
    LuMail,
    LuExternalLink,
} from "react-icons/lu";

import ProfileSectionCard, {
    DetailItem,
} from "../ProfileSectionCard";

import type { SocialInfo } from "../../profile.types";

interface SocialInformationProps {
    data: SocialInfo;
    onEdit: () => void;
}

const SocialInformation = ({
    data,
    onEdit,
}: SocialInformationProps) => {
    return (
        <ProfileSectionCard
            title="Social & Contact Information"
            description="Your social profiles and preferred contact details."
            icon={<LuShare2 className="h-5 w-5" />}
            onEdit={onEdit}
        >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <DetailItem label="GitHub">
                    {data?.github ? (
                        <a
                            href={data?.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex max-w-full items-center gap-2 text-primary hover:underline"
                        >
                            <LuGithub className="h-4 w-4 shrink-0" />
                            <span className="truncate">View Profile</span>
                            <LuExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                    ) : (
                        "Not provided"
                    )}
                </DetailItem>

                <DetailItem label="LinkedIn">
                    {data?.linkedin ? (
                        <a
                            href={data?.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex max-w-full items-center gap-2 text-primary hover:underline"
                        >
                            <LuLinkedin className="h-4 w-4 shrink-0" />
                            <span className="truncate">View Profile</span>
                            <LuExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                    ) : (
                        "Not provided"
                    )}
                </DetailItem>

                <DetailItem label="Portfolio URL">
                    {data?.portfolio ? (
                        <a
                            href={data?.portfolio}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex max-w-full items-center gap-2 text-primary hover:underline"
                        >
                            <LuGlobe className="h-4 w-4 shrink-0" />
                            <span className="truncate">Visit Portfolio</span>
                            <LuExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                    ) : (
                        "Not provided"
                    )}
                </DetailItem>

                <DetailItem label="Contact Email">
                    {data?.contactEmail ? (
                        <a
                            href={`mailto:${data?.contactEmail}`}
                            className="inline-flex max-w-full items-center gap-2 text-primary hover:underline"
                        >
                            <LuMail className="h-4 w-4 shrink-0" />
                            <span className="truncate">
                                {data?.contactEmail}
                            </span>
                        </a>
                    ) : (
                        "Not provided"
                    )}
                </DetailItem>
            </div>
        </ProfileSectionCard>
    );
};

export default SocialInformation;