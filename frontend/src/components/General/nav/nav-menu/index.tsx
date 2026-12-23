"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretDown } from "@fortawesome/free-solid-svg-icons";
import {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
    Popover,
    PopoverButton,
    PopoverPanel,
} from "@headlessui/react";
import clsx from "clsx";
import { IMenu } from "@/types/IMenu.d";

const useMenuState = ({ url, submenus = [] }: IMenu) => {
    // Pages are served with a trailing slash; compare paths without it.
    const pathname = usePathname().replace(/(.)\/$/, "$1");
    const isCurrent = (path: string) => pathname === path || pathname.startsWith(`${path}/`);

    // The most specific match, so a category page marks its category rather than All products.
    const currentSub = submenus
        .filter((sub) => isCurrent(sub.url))
        .sort((a, b) => b.url.length - a.url.length)[0];

    return {
        isActive: (url !== undefined && isCurrent(url)) || currentSub !== undefined,
        currentSub,
        // An article sits in the Insights section, but isn't the Insights page itself.
        ariaCurrent: pathname === (currentSub?.url ?? url) ? ("page" as const) : true,
    };
};

const menuClass = (active: boolean) =>
    clsx(
        "transition-colors duration-150",
        active ? "text-espacio-red font-medium" : "text-dark-grey hover:text-espacio-black",
    );

const submenuClass = (current: boolean) =>
    clsx(
        "block py-0.5 transition-colors duration-150",
        current ? "text-espacio-red font-medium" : "hover:text-espacio-red",
    );

const Caret = ({ active, open = false }: { active: boolean; open?: boolean }) => (
    <FontAwesomeIcon
        icon={faCaretDown}
        className={clsx(
            "text-xs transition-[color,transform] duration-300",
            active ? "text-espacio-red" : "text-mid-grey",
            open && "rotate-180",
        )}
    />
);

// Desktop: submenus open in a floating dropdown.
const NavMenu = ({ menu }: { menu: IMenu }) => {
    const { name, submenus, url } = menu;
    const { isActive, currentSub, ariaCurrent } = useMenuState(menu);

    if (!submenus) {
        return url ? (
            <Link
                href={url}
                aria-current={isActive ? ariaCurrent : undefined}
                className={clsx("py-1", menuClass(isActive))}
            >
                {name}
            </Link>
        ) : null;
    }

    return (
        <Popover className="relative">
            <PopoverButton
                aria-current={isActive || undefined}
                className={clsx("flex items-center gap-1 py-1", menuClass(isActive))}
            >
                {name}
                <Caret active={isActive} />
            </PopoverButton>
            <PopoverPanel
                anchor={{ to: "bottom", gap: "0.5em" }}
                className={clsx(
                    "z-50 border border-nav dark:border-line drop-shadow-xl bg-popover py-6 px-5 rounded-md min-w-[160px]",
                    "text-dark-grey capitalize font-montserrat font-light tracking-widest",
                )}
            >
                {({ close }) => (
                    <ul className="flex flex-col gap-3">
                        {submenus.map((sub) => (
                            <li key={sub.url}>
                                {/* Closes the dropdown too, since moving between pages doesn't. */}
                                <Link
                                    href={sub.url}
                                    aria-current={sub === currentSub ? ariaCurrent : undefined}
                                    className={submenuClass(sub === currentSub)}
                                    onClick={() => close()}
                                >
                                    {sub.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </PopoverPanel>
        </Popover>
    );
};

const panelTiming = { duration: 0.25, ease: "easeOut" } as const;

// Phones: submenus expand inline, and the current page's section starts open.
export const MobileNavMenu = ({ menu, onNavigate }: { menu: IMenu; onNavigate: () => void }) => {
    const { name, submenus, url } = menu;
    const { isActive, currentSub, ariaCurrent } = useMenuState(menu);

    if (!submenus) {
        return url ? (
            <Link
                href={url}
                aria-current={isActive ? ariaCurrent : undefined}
                className={clsx("block py-2", menuClass(isActive))}
                onClick={onNavigate}
            >
                {name}
            </Link>
        ) : null;
    }

    return (
        <Disclosure as="div" defaultOpen={isActive}>
            {({ open }) => (
                <>
                    <DisclosureButton
                        aria-current={isActive || undefined}
                        className={clsx(
                            "w-full flex items-center justify-between py-2",
                            menuClass(isActive),
                        )}
                    >
                        {name}
                        <Caret active={isActive} open={open} />
                    </DisclosureButton>
                    <AnimatePresence initial={false}>
                        {open && (
                            <DisclosurePanel
                                static
                                as={motion.div}
                                className="overflow-hidden"
                                // Timing sits in each state: the panel's own transition prop is Headless UI's.
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1, transition: panelTiming }}
                                exit={{ height: 0, opacity: 0, transition: panelTiming }}
                            >
                                <ul className="flex flex-col gap-3 pl-4 pt-1 pb-3 text-dark-grey capitalize font-montserrat font-light tracking-widest">
                                    {submenus.map((sub) => (
                                        <li key={sub.url}>
                                            <Link
                                                href={sub.url}
                                                aria-current={
                                                    sub === currentSub ? ariaCurrent : undefined
                                                }
                                                className={submenuClass(sub === currentSub)}
                                                onClick={onNavigate}
                                            >
                                                {sub.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </DisclosurePanel>
                        )}
                    </AnimatePresence>
                </>
            )}
        </Disclosure>
    );
};

export default NavMenu;
