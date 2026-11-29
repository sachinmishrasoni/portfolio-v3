
"use client";

import { useState } from "react";

import PageHeader from "@/components/common/PageHeader";

import ProfileOverview from "@/features/admin/profile/components/sections/ProfileOverview";
import ProfileStats from "@/features/admin/profile/components/sections/ProfileStats";
import BasicInformation from "@/features/admin/profile/components/sections/BasicInformation";
import ProfessionalInformation from "@/features/admin/profile/components/sections/ProfessionalInformation";
import SocialInformation from "@/features/admin/profile/components/sections/SocialInformation";

import ProfileFormDialog from "@/features/admin/profile/components/forms/ProfileFormDialog";

import {
  useProfileQuery,
} from "@/features/admin/profile/hooks/profile.queries";

import {
  useUpdateBasicInfoMutation,
  useUpdateProfessionalInfoMutation,
  useUpdateSocialInfoMutation,
} from "@/features/admin/profile/hooks/profile.mutations";

import type {
  Profile,
  ProfileSection,
} from "@/features/admin/profile/profile.types";

import type {
  BasicInfoFormValues,
  ProfessionalInfoFormValues,
  SocialInfoFormValues,
} from "@/features/admin/profile/profile.schema";
import AsyncContent from "@/components/common/AsyncContent";
import { INITIAL_PROFILE_DATA } from "@/features/admin/profile/profile.constants";

type ProfileFormSubmit =
  | {
    section: "basic";
    values: BasicInfoFormValues;
  }
  | {
    section: "professional";
    values: ProfessionalInfoFormValues;
  }
  | {
    section: "social";
    values: SocialInfoFormValues;
  };


const ProfilePage = () => {
  const [activeSection, setActiveSection] = useState<ProfileSection | null>(null);

  const { data, isLoading, isError, error, refetch } = useProfileQuery();

  // console.log("data", data);

  const updateBasicInfoMutation = useUpdateBasicInfoMutation();
  const updateProfessionalInfoMutation = useUpdateProfessionalInfoMutation();
  const updateSocialInfoMutation = useUpdateSocialInfoMutation();

  const isSubmitting =
    updateBasicInfoMutation.isPending ||
    updateProfessionalInfoMutation.isPending ||
    updateSocialInfoMutation.isPending;

  const profileData = data ?? INITIAL_PROFILE_DATA;

  const handleEdit = (section: ProfileSection) => {
    setActiveSection(section);
  };

  const handleSave = async (payload: ProfileFormSubmit) => {
    try {
      switch (payload.section) {
        case "basic":
          await updateBasicInfoMutation.mutateAsync(
            payload.values
          );
          break;

        case "professional":
          await updateProfessionalInfoMutation.mutateAsync(
            payload.values
          );
          break;

        case "social":
          await updateSocialInfoMutation.mutateAsync(
            payload.values
          );
          break;
      }

      setActiveSection(null);
    } catch (error) {
      console.error("Failed to update profile:", error);
    }
  };

  return (
    <AsyncContent
      isLoading={isLoading}
      isError={isError}
      error={error}
      isEmpty={!data}
      onRetry={() => refetch()}
      loadingMessage="Loading profile..."
      emptyMessage="Profile not found."
    >
      <div className="space-y-4">
        <PageHeader
          title="Profile"
          description="Manage your personal and professional profile information."
        />

        <ProfileOverview data={profileData} />

        <ProfileStats data={profileData} />

        <div className="space-y-4">
          <BasicInformation
            data={profileData?.basicInfo}
            onEdit={() => handleEdit("basic")}
          />

          <ProfessionalInformation
            data={profileData?.professionalInfo}
            onEdit={() => handleEdit("professional")}
          />

          <SocialInformation
            data={profileData?.socialInfo}
            onEdit={() => handleEdit("social")}
          />
        </div>

        <ProfileFormDialog
          open={activeSection !== null}
          section={activeSection}
          initialData={profileData}
          onSave={handleSave}
          onOpenChange={(open) => {
            if (!open) setActiveSection(null);
          }}
          isSubmitting={isSubmitting}
        />
      </div>
    </AsyncContent>
  );
};

export default ProfilePage;
