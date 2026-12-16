"use client";

import React, { useEffect, useState } from "react";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";

import { Button } from "@/components/ui/button";
import { useThemeTransition } from "@/hooks/useThemeTransition";
import { setUserMode } from "@/lib/theme/user-mode";

interface ThemeToggleProps {
    className?: string;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ className }) => {
    const [mounted, setMounted] = useState(false);

    const { resolvedTheme, switchTheme } = useThemeTransition();

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();

        const nextTheme = resolvedTheme === "dark" ? "light" : "dark";

        // Remember that this visitor chose a mode themselves.
        setUserMode(nextTheme);

        switchTheme(nextTheme, {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
        });
    };

    // Consistent server and initial client render.
    if (!mounted) {
        return (
            <Button
                type="button"
                size="icon"
                variant="outline"
                disabled
                aria-label="Toggle theme"
                title="Toggle theme"
                className={className}
            >
                <MdOutlineLightMode className="size-4" />
            </Button>
        );
    }

    return (
        <Button
            type="button"
            size="icon"
            variant="outline"
            onClick={handleClick}
            aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
            title="Toggle theme"
            className={className}
        >
            {resolvedTheme === "dark" ? (
                <MdOutlineLightMode className="size-4" />
            ) : (
                <MdOutlineDarkMode className="size-4" />
            )}
        </Button>
    );
};

export default ThemeToggle;
