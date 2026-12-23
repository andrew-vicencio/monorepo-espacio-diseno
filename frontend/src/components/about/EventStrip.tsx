"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { FadeIn, revealViewport } from "@/components/animations/animations";

export type CommunityEvent = { image: string; alt: string; name?: string; position?: string };

const arrowClass =
    "absolute top-1/2 -translate-y-1/2 z-10 hidden md:flex w-11 h-11 rounded-full bg-background/90 shadow-md items-center justify-center text-dark-grey hover:text-espacio-red transition aria-disabled:opacity-40 aria-disabled:pointer-events-none";

// A sideways-scrolling row of event photos; a name shows only when one is given.
const EventStrip = ({ events }: { events: CommunityEvent[] }) => {
    const rowRef = useRef<HTMLUListElement>(null);
    const [atStart, setAtStart] = useState(true);
    const [atEnd, setAtEnd] = useState(false);

    const updateEnds = () => {
        const row = rowRef.current;
        if (!row) return;

        setAtStart(row.scrollLeft <= 1);
        setAtEnd(row.scrollLeft + row.clientWidth >= row.scrollWidth - 1);
    };

    useEffect(() => {
        updateEnds();
        window.addEventListener("resize", updateEnds);

        return () => window.removeEventListener("resize", updateEnds);
    }, []);

    // Moves by most of a row's width, so a card stays in view for context.
    const scrollRow = (direction: 1 | -1) => {
        const row = rowRef.current;
        row?.scrollBy({ left: direction * row.clientWidth * 0.8, behavior: "smooth" });
    };

    // Mouse drag-to-scroll; touch already swipes natively.
    const drag = useRef<{ x: number; left: number } | null>(null);
    const [dragging, setDragging] = useState(false);

    const startDrag = (e: React.PointerEvent<HTMLUListElement>) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;

        drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
    };

    const moveDrag = (e: React.PointerEvent<HTMLUListElement>) => {
        if (!drag.current) return;
        e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
    };

    const endDrag = () => {
        drag.current = null;
        setDragging(false);
    };

    return (
        <motion.section
            className="relative py-10 md:py-12"
            aria-label="Community events"
            variants={FadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
        >
            <ul
                ref={rowRef}
                // Focusable, so the arrow keys can scroll it.
                tabIndex={0}
                aria-label="Event photos"
                className={clsx(
                    "flex gap-4 overflow-x-auto pb-4 select-none [scrollbar-width:thin]",
                    "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-espacio-red",
                    "px-6 md:px-12 xl:px-24 2xl:px-36 scroll-px-6 md:scroll-px-12 xl:scroll-px-24 2xl:scroll-px-36",
                    // Snapping would fight the drag, so it waits until the mouse is let go.
                    dragging ? "cursor-grabbing" : "cursor-grab snap-x snap-mandatory",
                )}
                onScroll={updateEnds}
                onPointerDown={startDrag}
                onPointerMove={moveDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
            >
                {events.map((event) => (
                    <li
                        key={event.image}
                        className="relative flex-shrink-0 snap-start w-48 md:w-56 aspect-[4/5] rounded-xl overflow-hidden shadow-md bg-light-grey/20"
                    >
                        <img
                            src={event.image}
                            alt={event.alt}
                            loading="lazy"
                            draggable={false}
                            className="absolute inset-0 w-full h-full object-cover"
                            style={{ objectPosition: event.position }}
                        />
                        {event.name && (
                            <>
                                <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent" />
                                <p className="absolute top-4 inset-x-4 font-montserrat text-white">
                                    {event.name}
                                </p>
                            </>
                        )}
                    </li>
                ))}
            </ul>

            {/* Dimmed at each end rather than removed, which would lose keyboard focus. */}
            {!(atStart && atEnd) && (
                <>
                    <button
                        className={`${arrowClass} left-4`}
                        aria-label="Previous events"
                        aria-disabled={atStart}
                        onClick={() => scrollRow(-1)}
                    >
                        <FontAwesomeIcon icon={faChevronLeft} />
                    </button>
                    <button
                        className={`${arrowClass} right-4`}
                        aria-label="More events"
                        aria-disabled={atEnd}
                        onClick={() => scrollRow(1)}
                    >
                        <FontAwesomeIcon icon={faChevronRight} />
                    </button>
                </>
            )}
        </motion.section>
    );
};

export default EventStrip;
