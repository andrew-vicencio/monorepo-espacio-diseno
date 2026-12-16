"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import LongRoundedCard, { ServiceType } from "@/components/General/cards/LongRoundedCard";
import { SlideUp, slideTransition } from "@/components/animations/animations";

const revealViewport = { once: true, margin: "0px 0px -25% 0px" };

// Matches the grid's md:grid-cols-2 lg:grid-cols-4.
const useGridColumns = () => {
    const [columns, setColumns] = React.useState(1);

    React.useEffect(() => {
        const md = window.matchMedia("(min-width: 768px)");
        const lg = window.matchMedia("(min-width: 1024px)");
        const update = () => setColumns(lg.matches ? 4 : md.matches ? 2 : 1);

        update();
        md.addEventListener("change", update);
        lg.addEventListener("change", update);

        return () => {
            md.removeEventListener("change", update);
            lg.removeEventListener("change", update);
        };
    }, []);

    return columns;
};

const ServicesCarousel = () => {
    const columns = useGridColumns();

    const ServicesArr: ServiceType[] = [
        {
            title: "Design & Planning",
            url: "/images/services/Service 1 - Design & Planning.jpg",
        },
        {
            title: "Interior Fit-Out & Project Management",
            url: "/images/services/Service 2 - Interior Fit-Out & Proj Mgt.jpg",
        },
        {
            title: "Office Systems Furniture & Customization",
            url: "/images/services/Service 3 - Office Systems Furniture & Customization.jpg",
        },
        {
            title: "Allied Facilities Management Services",
            url: "/images/services/Service 4 - Allied Facilities Mgt Services.jpg",
        },
    ];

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
                    <p className="font-source-sans text-espacio-red uppercase tracking-[0.2em] text-sm font-semibold mb-2">
                        What We Do
                    </p>
                    <h2 className="font-montserrat font-light text-3xl md:text-4xl tracking-wide">
                        Our Services
                    </h2>
                </div>
                <Link
                    href="/services"
                    className="font-source-sans text-sm font-semibold uppercase tracking-wider text-espacio-red hover:underline underline-offset-4 whitespace-nowrap"
                >
                    View All Services →
                </Link>
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                {ServicesArr.map(({ title, subtitle, url }, i) => (
                    // Own trigger per card; cards in the same row stagger left to right.
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={revealViewport}
                        transition={{ ...slideTransition, delay: (i % columns) * 0.1 }}
                    >
                        <LongRoundedCard title={title} subtitle={subtitle} url={url} />
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
};

export default ServicesCarousel;
