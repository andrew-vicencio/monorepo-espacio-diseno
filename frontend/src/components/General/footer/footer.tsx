"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { revealFrom, SlideUp } from "@/components/animations/animations";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
    faInstagram,
    faFacebookSquare,
    faLinkedin,
    faTiktok,
    faXTwitter,
    faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import type { SiteSettings, SocialPlatform } from "@/lib/siteSettings";

const socialIcons: Record<SocialPlatform, { icon: IconDefinition; label: string }> = {
    instagram: { icon: faInstagram, label: "Instagram" },
    facebook: { icon: faFacebookSquare, label: "Facebook" },
    linkedin: { icon: faLinkedin, label: "LinkedIn" },
    tiktok: { icon: faTiktok, label: "TikTok" },
    youtube: { icon: faYoutube, label: "YouTube" },
    x: { icon: faXTwitter, label: "X" },
};

// Keeps commas readable in the map's search, as the address was written before.
const mapQuery = (lines: string[]) =>
    encodeURIComponent(lines.join(" ")).replace(/%20/g, "+").replace(/%2C/g, ",");

type FooterProps = Pick<
    SiteSettings,
    "addressLines" | "phone" | "email" | "socialLinks" | "footerText" | "footerTagline"
>;

const Footer = ({
    addressLines,
    phone,
    email,
    socialLinks,
    footerText,
    footerTagline,
}: FooterProps) => {
    const [emailUser, emailDomain] = email.split("@");
    const linkedSocials = socialLinks.filter(({ url }) => url);

    const navLinks = [
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Products", href: "/products" },
        { label: "Projects", href: "/portfolio" },
        { label: "Insights", href: "/insights" },
        { label: "Careers", href: "/careers" },
        { label: "About Us", href: "/about-us" },
        { label: "Contact Us", href: "/contact-us" },
    ];

    return (
        <footer className="bg-black text-slate-300 overflow-hidden">
            <motion.div
                variants={SlideUp}
                initial="hidden"
                whileInView="visible"
                // Later than this, a short footer on a tall screen would never appear.
                viewport={revealFrom(10, 10)}
            >
                {/* Main footer grid */}
                <div className="px-6 py-10 md:px-12 xl:px-24 2xl:px-36 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 md:gap-10">
                    {/* Logo + tagline */}
                    <div className="flex flex-col gap-4 xl:col-span-1">
                        <Link href="/" aria-label="Espacio Diseño home" className="self-center">
                            <img
                                src="/logo.png"
                                alt="Espacio Diseño"
                                className="h-10 w-auto object-contain"
                            />
                        </Link>
                        <p className="font-source-sans text-slate-400 text-sm leading-relaxed font-light text-center">
                            {footerText}
                        </p>
                        {/* Social icons */}
                        <div className="flex gap-5 justify-center">
                            {linkedSocials.map(({ platform, url }, i) => (
                                <a
                                    key={`${platform}-${i}`}
                                    href={url}
                                    aria-label={`${socialIcons[platform].label} (opens in a new tab)`}
                                    className="text-slate-400 hover:text-white transition-colors duration-200 text-xl"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FontAwesomeIcon icon={socialIcons[platform].icon} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-montserrat text-white text-sm font-semibold uppercase tracking-widest">
                            Navigation
                        </h3>
                        <ul className="grid grid-cols-2 gap-x-8 gap-y-2">
                            {navLinks.map(({ label, href }) => (
                                <li key={label}>
                                    <Link
                                        href={href}
                                        className="font-source-sans text-slate-400 text-sm font-light tracking-wide hover:text-white transition-colors duration-200"
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact info */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-montserrat text-white text-sm font-semibold uppercase tracking-widest">
                            Contact
                        </h3>
                        <address className="not-italic grid grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-3">
                            <p className="font-source-sans text-slate-400 text-sm font-light leading-relaxed">
                                {addressLines.map((line, i) => (
                                    <React.Fragment key={i}>
                                        {i > 0 && <br />}
                                        {line}
                                    </React.Fragment>
                                ))}
                            </p>
                            <div className="flex flex-col gap-3">
                                <a
                                    href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                                    className="font-source-sans text-espacio-green text-sm hover:text-espacio-green/75 transition-colors"
                                >
                                    {phone}
                                </a>
                                {/* Lets the address wrap after the @ on narrow phones. */}
                                <a
                                    href={`mailto:${email}`}
                                    className="font-source-sans text-espacio-green text-sm hover:text-espacio-green/75 transition-colors"
                                >
                                    {`${emailUser}@`}
                                    <wbr />
                                    {emailDomain}
                                </a>
                            </div>
                        </address>
                    </div>

                    {/* Map */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-montserrat text-white text-sm font-semibold uppercase tracking-widest">
                            Find Us
                        </h3>
                        <div className="w-full h-36 rounded-lg overflow-hidden bg-slate-800">
                            <iframe
                                className="border-0 h-full w-full"
                                src={`https://www.google.com/maps/embed/v1/place?q=${mapQuery(addressLines)}&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8`}
                                title="Espacio Diseño office location"
                                loading="lazy"
                            />
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/10 px-6 py-5 md:px-12 xl:px-24 2xl:px-36 flex flex-col sm:flex-row justify-between items-center gap-2">
                    <p className="font-source-sans text-slate-400 text-xs">
                        © {new Date().getFullYear()} Espacio Diseño, Inc. All rights reserved.
                    </p>
                    {footerTagline && (
                        <p className="font-source-sans text-slate-400 text-xs">{footerTagline}</p>
                    )}
                </div>
            </motion.div>
        </footer>
    );
};

export default Footer;
