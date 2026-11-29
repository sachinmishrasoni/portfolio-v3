"use client";

import PageHeader from "@/components/common/PageHeader";
import ThemeList from "@/features/admin/settings/appearance/themes/components/list/ThemeList";
import { useThemesQuery } from "@/features/admin/settings/appearance/themes/hooks/theme.queries";

const ThemesPage = () => {
    const { data: themes = [], isLoading } = useThemesQuery();
    console.log("themes", themes, isLoading);
    return (
        <ThemeList
            themes={themes}
            loading={isLoading}
        />
    );
};

export default ThemesPage;