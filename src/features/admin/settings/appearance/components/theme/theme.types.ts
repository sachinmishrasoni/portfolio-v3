export type ThemeMode = "light" | "dark" | "system";

export interface ThemeModeOption {
    label: string;
    value: ThemeMode;
    icon: React.ElementType;
}

export interface ThemeModeCardProps {
    mode: ThemeModeOption;
    isSelected: boolean;
    onSelect: (mode: ThemeMode) => void;
}