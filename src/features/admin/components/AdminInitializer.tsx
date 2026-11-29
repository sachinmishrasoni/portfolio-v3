"use client";

import { useEffect, type ReactNode } from "react";
import { useProfileQuery } from "../profile/hooks/profile.queries";
import { useProfileStore } from "@/store/admin/profile.store";

interface AdminInitializerProps {
    children: ReactNode;
}

const AdminInitializer = ({ children }: AdminInitializerProps) => {
    const { data } = useProfileQuery();

    const setProfile = useProfileStore((state) => state.setProfile);

    useEffect(() => {
        if (data) {
            setProfile(data);
        }
    }, [data, setProfile]);

    return <>{children}</>;
};

export default AdminInitializer;