"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";

// With some slack, since a smooth scroll can land a few pixels off.
const isAbove = (element: HTMLElement) =>
    element.getBoundingClientRect().top <
    parseFloat(getComputedStyle(element).scrollMarginTop) - 16;

// Phones only: a button back up the page, shown once it has scrolled a little.
const UpButton = () => {
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const update = () => setShown(window.scrollY > window.innerHeight / 4);

        update();
        window.addEventListener("scroll", update, { passive: true });

        return () => window.removeEventListener("scroll", update);
    }, []);

    // Stops first at the nearest section above marked data-up-stop (like the product filters), else the top.
    const goUp = () => {
        const stops = [...document.querySelectorAll<HTMLElement>("[data-up-stop]")].filter(isAbove);
        const nearest = stops[stops.length - 1];

        if (nearest) nearest.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <AnimatePresence>
            {shown && (
                <motion.button
                    className="fixed bottom-6 right-6 z-40 md:hidden w-12 h-12 rounded-full bg-espacio-red text-white shadow-lg flex items-center justify-center"
                    aria-label="Scroll up"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                    onClick={goUp}
                >
                    <FontAwesomeIcon icon={faArrowUp} />
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default UpButton;
