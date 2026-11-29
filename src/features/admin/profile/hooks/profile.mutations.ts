import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
    updateBasicInfo,
    updateProfessionalInfo,
    updateSocialInfo,
} from "../profile.service";
import type {
    BasicInfoFormValues,
    ProfessionalInfoFormValues,
    SocialInfoFormValues,
} from "../profile.schema";
import { profileKeys } from "./profile.queries";

export const useUpdateBasicInfoMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: BasicInfoFormValues) =>
            updateBasicInfo(payload),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: profileKeys.detail(),
            });
        },
    });
};

export const useUpdateProfessionalInfoMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ProfessionalInfoFormValues) =>
            updateProfessionalInfo(payload),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: profileKeys.detail(),
            });
        },
    });
};

export const useUpdateSocialInfoMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: SocialInfoFormValues) =>
            updateSocialInfo(payload),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: profileKeys.detail(),
            });
        },
    });
};
