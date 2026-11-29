import { LuBriefcaseBusiness } from "react-icons/lu";

import ProfileSectionCard, {
    DetailItem,
} from "../ProfileSectionCard";

import type { ProfessionalInfo } from "../../profile.types";

interface ProfessionalInformationProps {
    data: ProfessionalInfo;
    onEdit: () => void;
}

const ProfessionalInformation = ({
    data,
    onEdit,
}: ProfessionalInformationProps) => {
    return (
        <ProfileSectionCard
            title="Professional Information"
            description="Your professional background and expertise."
            icon={<LuBriefcaseBusiness className="h-5 w-5" />}
            onEdit={onEdit}
        >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <DetailItem label="Professional Title">
                    {data?.professionalTitle}
                </DetailItem>

                <DetailItem label="Current Position">
                    {data?.currentPosition}
                </DetailItem>

                <DetailItem label="Current Company">
                    {data?.currentCompany}
                </DetailItem>

                <DetailItem label="Total Experience">
                    {data?.totalExperience}
                </DetailItem>

                <DetailItem label="Primary Specialization">
                    {data?.primarySpecialization}
                </DetailItem>

                <DetailItem
                    label="Professional Summary"
                    className="sm:col-span-2 xl:col-span-3"
                >
                    <p className="font-medium leading-6">
                        {data?.professionalSummary}
                    </p>
                </DetailItem>
            </div>
        </ProfileSectionCard>
    );
};

export default ProfessionalInformation;