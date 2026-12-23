"use client";

import React from "react";
import clsx from "clsx";
import { useTheme } from "next-themes";
import { FaMoon, FaSun } from "react-icons/fa";

// CSS picks the icon and label, so the button is right before scripts load.
const ThemeToggle = ({ className }: { className?: string }) => {
    const { resolvedTheme, setTheme } = useTheme();

    return (
        <button
            type="button"
            className={clsx(
                "p-2 text-dark-grey hover:text-espacio-black transition-colors",
                className,
            )}
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
            <span className="dark:hidden">
                <FaMoon size={18} aria-hidden />
                <span className="sr-only">Switch to dark mode</span>
            </span>
            <span className="hidden dark:inline">
                <FaSun size={18} aria-hidden />
                <span className="sr-only">Switch to light mode</span>
            </span>
        </button>
    );
};

export default ThemeToggle;
