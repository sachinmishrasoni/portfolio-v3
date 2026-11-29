
import { useQuery } from "@tanstack/react-query";

import {
    getThemeById,
    getThemes,
} from "../theme.service";

export const themeKeys = {
    all: ["themes"] as const,
    lists: () => [...themeKeys.all, "list"] as const,
    list: () => [...themeKeys.lists()] as const,
    details: () => [...themeKeys.all, "detail"] as const,
    detail: (themeId: string) => [...themeKeys.details(), themeId] as const,
};

export const useThemesQuery = () => useQuery({
    queryKey: themeKeys.list(),
    queryFn: getThemes,
});

export const useThemeQuery = (themeId: string) => useQuery({
    queryKey: themeKeys.detail(themeId),
    queryFn: () => getThemeById(themeId),
    enabled: Boolean(themeId),
});
