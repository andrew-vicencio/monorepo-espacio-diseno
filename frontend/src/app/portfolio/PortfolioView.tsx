"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
    FadeIn,
    revealViewport,
    SlideLeft,
    SlideRight,
    SlideUp,
    Stagger,
} from "@/components/animations/animations";
import type { SanityImageSource } from "@sanity/image-url";
import { focusPosition, urlFor } from "@/lib/sanityImage";
import ProjectSlideshow, { type Slide } from "@/components/portfolio/ProjectSlideshow";
import ExpandableText from "@/components/General/ExpandableText";
import PageHero from "@/components/General/PageHero";
import SimpleText from "@/components/General/SimpleText";
import type { PortfolioPage } from "@/lib/portfolioPage";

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
    images?: Array<SanityImageSource & { alt?: string }>;
    // Local image paths, used by the placeholders.
    coverSrc?: string;
    imageSrcs?: string[];
    videoUrl?: string;
    body?: BodyBlock[];
};

// Cover first, then the rest of the project's images.
const projectSlides = (project: SanityProject, width: number): Slide[] => {
    const sanityImages = [project.coverImage, ...(project.images ?? [])].flatMap((image) =>
        image
            ? [
                  {
                      src: urlFor(image).width(width).format("webp").quality(80).url(),
                      alt: image.alt ?? project.title,
                      position: focusPosition(image),
                  },
              ]
            : [],
    );
    const localImages = [project.coverSrc, ...(project.imageSrcs ?? [])].flatMap((src) =>
        src ? [{ src, alt: project.title }] : [],
    );

    return [...sanityImages, ...localImages];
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
        _id: "placeholder-long",
        title: "Regional Office Workstation Rollout",
        client: "Financial Services",
        featured: true,
        coverSrc: "/images/services/Service Page/service 3.jpg",
        body: textBlocks(
            "A multi-site workstation programme for a financial services firm consolidating its regional offices. The brief called for a single, consistent desking standard that could flex across very different floor plates, from compact provincial branches to a large central operations hub.",
            "We began with a series of workshops with department heads to understand how each team actually works: how often they collaborate, how much storage they need at the desk, and which roles spend most of the day on calls. Those findings shaped a small family of workstation types rather than a one-size-fits-all layout.",
            "The final specification pairs L-shaped desks with mid-height screens in the client's colours, mobile pedestals for personal storage, and shared lockers at the end of each run. Frosted upper panels keep sightlines open across the floor while still giving each seat a degree of privacy.",
            "Installation was phased branch by branch over six months, with most of the work carried out over weekends so that teams could leave on Friday and return on Monday to a finished space. Our facilities team handled the decommissioning and removal of the old furniture at each site.",
            "Since completion the client has adopted the same standard for two further offices, and we continue to supply additional workstations as their teams grow.",
        ),
    },
    {
        _id: "placeholder-3",
        title: "Elevator Lobby & Reception",
        coverSrc: "/images/home/break-1.jpg",
        imageSrcs: ["/images/lounge.jpg", "/images/CTA.jpg"],
    },
    {
        _id: "placeholder-4",
        title: "Breakout Zone",
        coverSrc: "/images/home/break-3.jpg",
        imageSrcs: ["/images/Products/Seating.jpg"],
    },
    {
        _id: "placeholder-5",
        title: "Boardroom Refresh",
        coverSrc: "/images/services/Photo Intro Services.jpg",
        imageSrcs: ["/images/home/break-2.jpg", "/images/Products/Panels.jpg"],
    },
    {
        _id: "placeholder-6",
        title: "Satellite Office Layout",
        coverSrc: "/images/services/Service Page/Service 1.jpeg",
        imageSrcs: [
            "/images/Products/Desking.jpg",
            "/images/Products/Storage.jpeg",
            "/images/home/break-1.jpg",
        ],
    },
];

const PortfolioView = ({
    content,
    projects: sanityProjects,
}: {
    content: PortfolioPage;
    projects: SanityProject[];
}) => {
    const projects = process.env.NODE_ENV === "development" ? placeholderProjects : sanityProjects;

    const featured = projects.filter((p) => p.featured);
    const rest = projects.filter((p) => !p.featured);

    return (
        <div>
            <PageHero
                title={content.title}
                image={content.heroImage.src}
                imagePosition="object-bottom"
                imageFocus={content.heroImage.position}
            >
                {content.intro && (
                    <SimpleText value={content.intro} strongClassName="text-white font-semibold" />
                )}
            </PageHero>

            {/* Featured projects */}
            {featured.length > 0 && (
                <section
                    className="flex flex-col gap-10 pt-12 pb-16 md:pt-16 md:pb-20 px-6 md:px-12 xl:px-24 2xl:px-36"
                    aria-labelledby="featured-heading"
                >
                    <motion.h2
                        id="featured-heading"
                        className="font-montserrat font-light text-3xl md:text-4xl"
                        variants={SlideUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={revealViewport}
                    >
                        {content.featuredHeading}
                    </motion.h2>
                    <div className="flex flex-col gap-16">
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
                            const imgPosition = focusPosition(project.coverImage);
                            const paragraphs = bodyParagraphs(project.body);

                            return (
                                <motion.div
                                    key={project._id}
                                    className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12"
                                    variants={Stagger}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={revealViewport}
                                >
                                    <motion.div
                                        className={`w-full lg:w-[340px] aspect-[3/2] rounded-xl overflow-hidden shadow-lg dark:bg-white flex-shrink-0 ${i % 2 ? "lg:order-2" : ""}`}
                                        variants={i % 2 ? SlideLeft : SlideRight}
                                    >
                                        {mediaSrc ? (
                                            <video
                                                controls
                                                playsInline
                                                poster={imgSrc ?? undefined}
                                                aria-label={project.title}
                                                className="w-full h-full object-cover"
                                            >
                                                <source src={mediaSrc} />
                                            </video>
                                        ) : imgSrc ? (
                                            <img
                                                src={imgSrc}
                                                alt={imgAlt}
                                                className="w-full h-full object-cover"
                                                style={{ objectPosition: imgPosition }}
                                            />
                                        ) : null}
                                    </motion.div>
                                    <motion.div
                                        className="flex-1 flex flex-col gap-6"
                                        variants={i % 2 ? SlideRight : SlideLeft}
                                    >
                                        <div>
                                            {project.client && (
                                                <p className="font-source-sans text-espacio-red uppercase tracking-[0.2em] text-sm font-semibold mb-2">
                                                    {project.client}
                                                </p>
                                            )}
                                            <h3 className="font-montserrat text-lg md:text-xl font-light">
                                                {project.title}
                                            </h3>
                                        </div>
                                        {paragraphs.length > 0 && (
                                            <ExpandableText paragraphs={paragraphs} />
                                        )}
                                    </motion.div>
                                </motion.div>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* Project gallery */}
            {rest.length > 0 && (
                <section
                    className="flex flex-col gap-10 pb-16 md:pb-20 px-6 md:px-12 xl:px-24 2xl:px-36"
                    aria-labelledby="gallery-heading"
                >
                    <motion.h2
                        id="gallery-heading"
                        className="font-montserrat font-light text-3xl md:text-4xl"
                        variants={SlideUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={revealViewport}
                    >
                        {content.galleryHeading}
                    </motion.h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {rest.map((proj) => (
                            // Own trigger per card, so each row fades in together.
                            <motion.li
                                key={proj._id}
                                className="flex flex-col gap-3"
                                variants={FadeIn}
                                initial="hidden"
                                whileInView="visible"
                                viewport={revealViewport}
                            >
                                <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-md dark:bg-white">
                                    {proj.videoUrl ? (
                                        <video
                                            controls
                                            aria-label={proj.title}
                                            className="w-full h-full object-cover"
                                        >
                                            <source src={proj.videoUrl} />
                                        </video>
                                    ) : (
                                        <ProjectSlideshow slides={projectSlides(proj, 800)} />
                                    )}
                                </div>
                                <h3 className="font-montserrat text-sm md:text-base font-light">
                                    {proj.title}
                                </h3>
                            </motion.li>
                        ))}
                    </ul>
                </section>
            )}

            {projects.length === 0 && (
                <div className="py-32 text-center text-dark-grey font-source-sans">
                    {content.emptyText}
                </div>
            )}
        </div>
    );
};

export default PortfolioView;
