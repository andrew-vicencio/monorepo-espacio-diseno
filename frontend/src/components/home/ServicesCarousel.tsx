"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import LongRoundedCard from "@/components/General/cards/LongRoundedCard";
import { revealViewport, SlideUp, slideTransition } from "@/components/animations/animations";
import { useColumnCount } from "@/utils/useColumnCount";
import type { HomeService, HomeServicesSection } from "@/lib/homePage";
import { slugify } from "@/utils/utils";

interface ServicesCarouselProps {
    section: HomeServicesSection;
    services: HomeService[];
}

const ServicesCarousel = ({ section, services }: ServicesCarouselProps) => {
    // Matches the grid's md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5.
    const columns = useColumnCount({ base: 1, md: 2, lg: 3, xl: 5 });

    const { eyebrow, title, allServices } = section;

    const cards = services.map((service) => (
        <LongRoundedCard
            key={service.title}
            title={service.title}
            image={service.image}
            href={`/services/#${slugify(service.title)}`}
        />
    ));

    if (allServices.showAsCard) {
        cards.push(
            <Link
                key="all-services"
                href="/services"
                className="flex h-[60vh] flex-col justify-end md:rounded-xl bg-espacio-red p-6 pb-8 shadow-lg outline-none focus-visible:ring-4 focus-visible:ring-espacio-red focus-visible:ring-offset-2"
            >
                {/* Bold, so white on the brand red (4.4:1) counts as large text. */}
                <h3 className="font-montserrat text-xl text-white font-bold leading-snug">
                    {/* Non-breaking space keeps the arrow with the last word. */}
                    {`${allServices.label}\u00a0`}
                    <span aria-hidden>→</span>
                </h3>
                {allServices.cardText && (
                    <p className="font-source-sans text-white text-sm mt-1">
                        {allServices.cardText}
                    </p>
                )}
            </Link>,
        );
    }

    return (
        <motion.section
            className="py-16 md:px-12 xl:px-24 2xl:px-36"
            aria-label="Our Services"
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
        >
            <motion.div
                variants={SlideUp}
                className="px-6 md:px-0 mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
            >
                <div>
                    {eyebrow && (
                        <p className="font-source-sans text-espacio-red uppercase tracking-[0.2em] text-sm font-semibold mb-2">
                            {eyebrow}
                        </p>
                    )}
                    <h2 className="font-montserrat font-light text-3xl md:text-4xl tracking-wide">
                        {title}
                    </h2>
                </div>
                {!allServices.showAsCard && (
                    <Link
                        href="/services"
                        className="font-source-sans text-sm font-semibold uppercase tracking-wider text-espacio-red hover:underline underline-offset-4 whitespace-nowrap"
                    >
                        {allServices.label} <span aria-hidden>→</span>
                    </Link>
                )}
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8 xl:grid-cols-5 xl:gap-6">
                {cards.map((card, i) => (
                    // Own trigger per card; cards in the same row stagger left to right.
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={revealViewport}
                        transition={{ ...slideTransition, delay: (i % columns) * 0.1 }}
                    >
                        {card}
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
};

export default ServicesCarousel;
