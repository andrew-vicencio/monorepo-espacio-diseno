"use client";

import React, { useState, useEffect } from "react";

import NavMenu, { MobileNavMenu } from "./nav-menu";

import "./styles.css";
import { IMenu } from "@/types/IMenu.d";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import SiteLogo from "@/components/General/SiteLogo";
import ThemeToggle from "@/components/General/ThemeToggle";
import { FaBars, FaTimes } from "react-icons/fa";
import clsx from "clsx";

// The menu's links and order stay in code; product category names come from Sanity.
const NavBar = ({ productLabels = {} }: { productLabels?: Record<string, string> }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        // Restored scroll position on reload fires no scroll event.
        handleScroll();

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const productLink = (slug: string) => ({
        name: productLabels[slug] ?? slug,
        url: `/products/${slug}`,
    });

    const navMap: IMenu[] = [
        {
            name: "Home",
            url: "/",
        },
        {
            name: "Services",
            submenus: [
                {
                    name: "services",
                    url: "/services",
                },
                {
                    name: "portfolio",
                    url: "/portfolio",
                },
            ],
        },
        {
            name: "Products",
            submenus: [
                {
                    name: "all products",
                    url: "/products",
                },
                ...["seating", "panels", "desking", "storage", "custom"].map(productLink),
            ],
        },
        {
            name: "About",
            submenus: [
                {
                    name: "about us",
                    url: "/about-us",
                },
                {
                    name: "insights",
                    url: "/insights",
                },
                {
                    name: "careers",
                    url: "/careers",
                },
            ],
        },
    ];

    return (
        <header
            className={clsx(
                "sticky top-0 z-50 w-full transition-[background-color,box-shadow,padding] duration-300",
                // CSS, timed to match the hero text, so it doesn't wait for the JavaScript.
                "animate-in fade-in slide-in-from-top-10 [animation-duration:500ms] ease-out motion-reduce:animate-none",
                "flex flex-col md:flex-row gap-4 md:gap-14 items-center justify-between",
                "px-6 md:px-12 xl:px-24 2xl:px-36",
                scrolled ? "bg-card shadow-md py-3 md:py-4" : "bg-nav py-4 md:py-5 lg:py-6",
            )}
        >
            <div className="flex w-full md:w-auto items-center justify-between gap-6">
                <Link href="/" aria-label="Espacio Diseño home">
                    <SiteLogo alt="Espacio Diseño logo" className="h-10 md:h-12" />
                </Link>
                <div className="flex items-center gap-2 md:hidden">
                    <ThemeToggle />
                    <button
                        className="p-2 text-dark-grey hover:text-espacio-black transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
                    </button>
                </div>
            </div>

            {/* Desktop nav */}
            <nav
                aria-label="Main"
                className="hidden md:flex items-center gap-8 lg:gap-10 text-base font-light tracking-wide"
            >
                {navMap.map((navItem, i) => (
                    <NavMenu menu={navItem} key={i} />
                ))}
                <ThemeToggle />
                <Link
                    href="/contact-us"
                    className={clsx(
                        "font-source-sans font-semibold tracking-wide text-sm uppercase",
                        "text-white bg-espacio-red",
                        "rounded-md px-5 py-2.5 border-2 border-espacio-red",
                        "hover:bg-background hover:text-espacio-red transition-colors duration-200",
                        "whitespace-nowrap",
                    )}
                >
                    Talk to Us
                </Link>
            </nav>

            {/* Mobile nav: scrolls within the screen when open sections make it taller than the phone. */}
            <AnimatePresence>
                {isOpen && (
                    <motion.nav
                        key="mobile-nav"
                        aria-label="Main"
                        className="flex md:hidden flex-col w-full gap-1 pb-4 max-h-[calc(100svh-5.5rem)] overflow-y-auto"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                        <div className="flex flex-col text-base font-light tracking-wide gap-1">
                            {navMap.map((navItem, i) => (
                                <div key={i} className="border-b border-line py-1">
                                    <MobileNavMenu
                                        menu={navItem}
                                        onNavigate={() => setIsOpen(false)}
                                    />
                                </div>
                            ))}
                        </div>
                        <Link
                            href="/contact-us"
                            onClick={() => setIsOpen(false)}
                            className={clsx(
                                "mt-3 w-full text-center font-semibold tracking-wide text-sm uppercase",
                                "text-white bg-espacio-red",
                                "rounded-md px-5 py-3 border-2 border-espacio-red",
                                "hover:bg-background hover:text-espacio-red transition-colors duration-200",
                            )}
                        >
                            Talk to Us
                        </Link>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
};

export default NavBar;
