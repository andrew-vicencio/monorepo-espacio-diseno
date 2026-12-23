"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { revealViewport, SlideLeft, SlideUp, Stagger } from "@/components/animations/animations";
import type { SanityImageSource } from "@sanity/image-url";
import { urlFor } from "@/lib/sanityImage";
import type { SectionHeading } from "@/lib/homePage";
import PauseButton from "@/components/General/PauseButton";
import ClientLogoSlider from "./ClientLogoSlider";

type SanityClient = {
    _id: string;
    name: string;
    logo?: SanityImageSource;
};

const staticClients = [
    { img: "/clients/svg/facebook.svg", name: "Facebook" },
    { img: "/clients/svg/adidas.svg", name: "Adidas" },
    { img: "/clients/svg/agoda.svg", name: "Agoda" },
    { img: "/clients/svg/alaska.svg", name: "Alaska" },
    { img: "/clients/svg/amdocs.svg", name: "Amdocs" },
    { img: "/clients/svg/cathay-pacific.svg", name: "Cathay Pacific" },
    { img: "/clients/svg/cognizant.svg", name: "Cognizant" },
    { img: "/clients/svg/daikin.svg", name: "Daikin" },
    { img: "/clients/svg/lufthansa.svg", name: "Lufthansa" },
];

interface ClientCarouselProps {
    heading: SectionHeading;
    clients?: SanityClient[];
}

const ClientCarousel = ({ heading, clients }: ClientCarouselProps) => {
    const [paused, setPaused] = useState(false);

    const items =
        clients && clients.length > 0
            ? clients.map((c) => ({
                  img: c.logo ? urlFor(c.logo).height(80).format("webp").url() : "",
                  name: c.name,
              }))
            : staticClients;

    return (
        <motion.section
            className="mt-24 md:px-12 xl:px-24 2xl:px-36 overflow-hidden"
            aria-label="Our clients"
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            variants={Stagger}
        >
            <div className="flex flex-col gap-10">
                <motion.div
                    variants={SlideUp}
                    className="flex items-end justify-between gap-4 px-6 md:px-0"
                >
                    <div>
                        {heading.eyebrow && (
                            <p className="font-source-sans text-espacio-red uppercase tracking-[0.2em] text-sm font-semibold mb-2">
                                {heading.eyebrow}
                            </p>
                        )}
                        <h2 className="font-montserrat font-light text-3xl md:text-4xl tracking-wide">
                            {heading.title}
                        </h2>
                    </div>
                    <PauseButton
                        paused={paused}
                        onToggle={() => setPaused(!paused)}
                        label="client logos"
                        className="w-10 h-10 border border-line-strong"
                    />
                </motion.div>
                <motion.div
                    variants={SlideLeft}
                    className="relative overflow-hidden motion-reduce:hidden"
                >
                    <div
                        className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10"
                        style={{
                            background:
                                "linear-gradient(to right, hsl(var(--background)), transparent)",
                        }}
                    />
                    <div
                        className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10"
                        style={{
                            background:
                                "linear-gradient(to left, hsl(var(--background)), transparent)",
                        }}
                    />
                    {/* Two copies of the logos; the loop scrolls by one copy (-50%) */}
                    <div
                        className="flex w-max items-center animate-marquee md:[animation-duration:60s]"
                        style={{ animationPlayState: paused ? "paused" : "running" }}
                    >
                        {[0, 1].map((copy) =>
                            items.map(({ img, name }, j) => (
                                <div
                                    key={`${copy}-${j}`}
                                    aria-hidden={copy === 1 || undefined}
                                    className="flex-shrink-0 px-6 md:px-8"
                                >
                                    {img && (
                                        <img
                                            src={img}
                                            alt={name}
                                            loading="lazy"
                                            className="h-8 md:h-10 w-auto client-logo"
                                        />
                                    )}
                                </div>
                            )),
                        )}
                    </div>
                </motion.div>
                {/* Replaces the moving row when animations are turned off */}
                <ClientLogoSlider items={items} className="hidden motion-reduce:flex" />
            </div>
        </motion.section>
    );
};

export default ClientCarousel;
