
import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
    createTheme,
    deleteTheme,
    duplicateTheme,
    updateTheme,
} from "../theme.service";

import type {
    CreateThemePresetInput,
    UpdateThemePresetInput,
} from "../theme.types";

import { themeKeys } from "./theme.queries";

// Create Theme Mutation
export const useCreateThemeMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateThemePresetInput) =>
            createTheme(payload),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: themeKeys.lists(),
            });
        },
    });
};

// Update Theme Mutation
export const useUpdateThemeMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            themeId,
            payload,
        }: {
            themeId: string;
            payload: UpdateThemePresetInput;
        }) => updateTheme(themeId, payload),

        onSuccess: async (_, variables) => {
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: themeKeys.lists(),
                }),
                queryClient.invalidateQueries({
                    queryKey: themeKeys.detail(variables.themeId),
                }),
            ]);
        },
    });
};

// Delete Theme Mutation
export const useDeleteThemeMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (themeId: string) => deleteTheme(themeId),

        onSuccess: async (_, themeId) => {
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: themeKeys.lists(),
                }),
                queryClient.removeQueries({
                    queryKey: themeKeys.detail(themeId),
                }),
            ]);
        },
    });
};

// Duplicate Theme Mutation
export const useDuplicateThemeMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (themeId: string) => duplicateTheme(themeId),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: themeKeys.lists(),
            });
        },
    });
};
