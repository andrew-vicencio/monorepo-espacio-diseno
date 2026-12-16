"use client";

import * as React from "react";
import CallToAction from "@/components/General/CTA/CallToAction";
import { motion } from "framer-motion";
import {
    FadeIn,
    SlideDown,
    SlideLeft,
    SlideRight,
    SlideUp,
    StaggeredFadeIn,
} from "@/components/animations/animations";
import type { SanityImageSource } from "@sanity/image-url";
import { urlFor } from "@/lib/sanityImage";

type BodyBlock = {
    _type: string;
    _key: string;
    style?: string;
    children?: Array<{ text?: string }>;
};

// Plain-text paragraphs from the body; headings and images are skipped.
const bodyParagraphs = (body?: BodyBlock[]) =>
    (body ?? [])
        .filter((block) => block._type === "block" && (block.style ?? "normal") === "normal")
        .map((block) => block.children?.map((child) => child.text ?? "").join("") ?? "")
        .filter(Boolean);

const textBlocks = (...paragraphs: string[]): BodyBlock[] =>
    paragraphs.map((text, i) => ({ _type: "block", _key: `p${i}`, children: [{ text }] }));

export type SanityProject = {
    _id: string;
    title: string;
    client?: string;
    featured?: boolean;
    coverImage?: SanityImageSource & { alt?: string };
    // Local image path, used by the placeholders.
    coverSrc?: string;
    images?: Array<SanityImageSource & { alt?: string }>;
    videoUrl?: string;
    body?: BodyBlock[];
};

// Development-only stand-ins until real projects are in Sanity.
const placeholderProjects: SanityProject[] = [
    {
        _id: "placeholder-1",
        title: "Headquarters Lobby",
        client: "Real Estate",
        featured: true,
        coverSrc: "/images/lounge.jpg",
        body: textBlocks(
            "A double-height lobby reworked into a bright, welcoming arrival space. Floor-to-ceiling glazing brings the garden indoors, while layered seating zones give visitors and staff places to wait, meet and unwind.",
            "We handled the design, furniture selection and fit-out, phasing the works so the building stayed open throughout.",
        ),
    },
    {
        _id: "placeholder-2",
        title: "Open-Plan Office Fit-Out",
        client: "Shared Services",
        featured: true,
        coverSrc: "/images/home/break-2.jpg",
        body: textBlocks(
            "A full-floor fit-out for a growing operations team, built around long benching runs that make the most of the natural light.",
            "Feature ceiling bands and planter dividers break up the floor plate, giving each team a sense of place without closing anything off. Ergonomic seating and pedestal storage were specified and supplied in-house.",
        ),
    },
    {
        _id: "placeholder-3",
        title: "Elevator Lobby & Reception",
        coverSrc: "/images/home/break-1.jpg",
    },
    { _id: "placeholder-4", title: "Breakout Zone", coverSrc: "/images/home/break-3.jpg" },
    {
        _id: "placeholder-5",
        title: "Boardroom Refresh",
        coverSrc: "/images/services/Photo Intro Services.jpg",
    },
    {
        _id: "placeholder-6",
        title: "Satellite Office Layout",
        coverSrc: "/images/services/Service Page/Service 1.jpeg",
    },
];

const PortfolioView = ({ projects: sanityProjects }: { projects: SanityProject[] }) => {
    const projects = process.env.NODE_ENV === "development" ? placeholderProjects : sanityProjects;

    const featured = projects.filter((p) => p.featured);
    const rest = projects.filter((p) => !p.featured);

    return (
        <>
            <main>
                {/* Hero banner */}
                <div className="flex flex-col md:flex-row min-h-[50vh]">
                    <div className="lg:max-w-[55vw] bg-espacio-red flex-shrink-0">
                        <div className="flex flex-col px-6 py-8 md:p-12 xl:pl-24 2xl:pl-36 gap-8 text-white h-full justify-center">
                            <div>
                                <p className="font-source-sans uppercase tracking-[0.2em] text-sm font-semibold text-white/70 mb-3">
                                    Our Work
                                </p>
                                <h1 className="font-montserrat font-light tracking-wide text-4xl md:text-5xl">
                                    Projects
                                </h1>
                            </div>
                            <div className="font-source-sans leading-7 tracking-wide text-white/90 flex flex-col gap-4 max-w-xl">
                                <p>
                                    At Espacio Diseño, we take great pride in our impressive track
                                    record, with a remarkable{" "}
                                    <strong className="text-white font-bold">
                                        80% rate of repeat clients
                                    </strong>
                                    . This has also led to numerous referrals, as satisfied clients
                                    recommend us to other companies, further expanding our network
                                    and reinforcing our standing as a trusted fit-out and furniture
                                    contractor within the industry.
                                </p>
                                <p>
                                    This enduring trust has established us as a reliable partner for
                                    our clients during every milestone, whether it be expansion,
                                    relocation, or renovation.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 min-h-[40vh] md:min-h-full">
                        <img
                            src="/images/projects/intro.png"
                            alt="Espacio Diseño completed office fit-out project Philippines"
                            className="h-full w-full object-cover object-bottom"
                        />
                    </div>
                </div>

                {/* Featured projects */}
                {featured.length > 0 && (
                    <section
                        className="flex flex-col gap-16 py-16 px-6 md:px-12 xl:px-24 2xl:px-36 md:py-20"
                        aria-label="Featured projects"
                    >
                        <div>
                            <p className="font-source-sans text-espacio-red uppercase tracking-[0.2em] text-sm font-semibold mb-3">
                                Case Studies
                            </p>
                            <h2 className="font-montserrat font-light text-3xl md:text-4xl">
                                Featured Projects
                            </h2>
                        </div>
                        {featured.map((project, i) => {
                            const mediaSrc = project.videoUrl ?? null;
                            const imgSrc = project.coverImage
                                ? urlFor(project.coverImage)
                                      .width(960)
                                      .format("webp")
                                      .quality(80)
                                      .url()
                                : (project.coverSrc ?? null);
                            const imgAlt = project.coverImage?.alt ?? project.title;
                            const paragraphs = bodyParagraphs(project.body);

                            return (
                                <motion.div
                                    key={project._id}
                                    className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16"
                                    variants={FadeIn}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                >
                                    <motion.div
                                        className={`w-full lg:w-auto lg:max-w-[480px] rounded-xl overflow-hidden shadow-lg flex-shrink-0 ${i % 2 ? "lg:order-2" : ""}`}
                                        variants={i % 2 ? SlideLeft : SlideRight}
                                    >
                                        {mediaSrc ? (
                                            <video
                                                loop
                                                autoPlay
                                                muted
                                                playsInline
                                                className="w-full object-cover"
                                            >
                                                <source src={mediaSrc} />
                                            </video>
                                        ) : imgSrc ? (
                                            <img
                                                src={imgSrc}
                                                alt={imgAlt}
                                                className="w-full object-cover"
                                            />
                                        ) : null}
                                    </motion.div>
                                    <motion.div className="flex-1 flex flex-col gap-6">
                                        <div>
                                            {project.client && (
                                                <p className="font-source-sans text-espacio-red uppercase tracking-[0.2em] text-sm font-semibold mb-2">
                                                    {project.client}
                                                </p>
                                            )}
                                            <motion.h3
                                                className="font-montserrat text-xl md:text-2xl font-light"
                                                variants={SlideDown}
                                            >
                                                {project.title}
                                            </motion.h3>
                                        </div>
                                        {paragraphs.length > 0 && (
                                            <div className="font-source-sans text-dark-grey leading-7 tracking-wide flex flex-col gap-4">
                                                {paragraphs.map((text, j) => (
                                                    <p key={j}>{text}</p>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                </motion.div>
                            );
                        })}
                    </section>
                )}

                {/* Project gallery */}
                {rest.length > 0 && (
                    <section
                        className="pb-20 px-6 md:px-12 xl:px-24 2xl:px-36"
                        aria-label="Project gallery"
                    >
                        <div className="mb-10">
                            <p className="font-source-sans text-espacio-red uppercase tracking-[0.2em] text-sm font-semibold mb-3">
                                Project Gallery
                            </p>
                            <h2 className="font-montserrat font-light text-3xl md:text-4xl">
                                More Projects
                            </h2>
                        </div>
                        <motion.ul
                            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
                            variants={StaggeredFadeIn}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            {rest.map((proj) => {
                                const videoSrc = proj.videoUrl;
                                const imgSrc = proj.coverImage
                                    ? urlFor(proj.coverImage)
                                          .width(800)
                                          .format("webp")
                                          .quality(80)
                                          .url()
                                    : (proj.coverSrc ?? null);
                                const imgAlt = proj.coverImage?.alt ?? proj.title;

                                return (
                                    <motion.li
                                        key={proj._id}
                                        className="rounded-xl overflow-hidden shadow-md bg-slate-900"
                                        variants={SlideUp}
                                    >
                                        <div className="px-4 py-3 bg-slate-800">
                                            <h3 className="font-montserrat text-white text-sm font-medium">
                                                {proj.title}
                                            </h3>
                                        </div>
                                        {videoSrc ? (
                                            <video className="w-full" controls>
                                                <source src={videoSrc} />
                                            </video>
                                        ) : imgSrc ? (
                                            <img
                                                src={imgSrc}
                                                alt={imgAlt}
                                                className="w-full object-cover"
                                            />
                                        ) : null}
                                    </motion.li>
                                );
                            })}
                        </motion.ul>
                    </section>
                )}

                {projects.length === 0 && (
                    <div className="py-32 text-center text-dark-grey font-source-sans">
                        Projects coming soon.
                    </div>
                )}
            </main>
            <CallToAction />
        </>
    );
};

export default PortfolioView;
