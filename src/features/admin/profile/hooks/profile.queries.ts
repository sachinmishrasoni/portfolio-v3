import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../profile.service";

export const profileKeys = {
    all: ["profile"] as const,
    details: () => [...profileKeys.all, "detail"] as const,
    detail: () => [...profileKeys.details()] as const,
};

export const useProfileQuery = () => useQuery({
    queryKey: profileKeys.detail(),
    queryFn: getProfile,
});