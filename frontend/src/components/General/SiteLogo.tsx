import React from "react";
import clsx from "clsx";

type SiteLogoProps = { alt: string; className?: string };

// The dark version has a white tagline.
const SiteLogo = ({ alt, className }: SiteLogoProps) => (
    <>
        <img
            src="/logo.png"
            alt={alt}
            className={clsx("w-auto object-contain dark:hidden", className)}
        />
        <img
            src="/logo-dark.png"
            alt={alt}
            className={clsx("hidden w-auto object-contain dark:block", className)}
        />
    </>
);

export default SiteLogo;
