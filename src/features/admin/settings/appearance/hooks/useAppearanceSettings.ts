
"use client";

import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getAppearanceSettings,
    saveAppearanceSettings,
} from "../appearance.service";

import type { AppearanceSettings } from "../appearance.types";

export const APPEARANCE_QUERY_KEY = ["appearance-settings"];

// Get Appearance Settings
export const useAppearanceSettings = () => {
    return useQuery({
        queryKey: APPEARANCE_QUERY_KEY,
        queryFn: getAppearanceSettings,
        staleTime: 5 * 60 * 1000,
    });
};

// Save Appearance Settings
export const useSaveAppearanceSettings = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: AppearanceSettings) =>
            saveAppearanceSettings(data),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: APPEARANCE_QUERY_KEY,
            });
        },
    });
};
