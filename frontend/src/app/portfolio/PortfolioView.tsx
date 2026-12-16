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
import ProjectSlideshow, { type Slide } from "@/components/portfolio/ProjectSlideshow";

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

const PortfolioView = ({ projects: sanityProjects }: { projects: SanityProject[] }) => {
    const projects = process.env.NODE_ENV === "development" ? placeholderProjects : sanityProjects;

    const featured = projects.filter((p) => p.featured);
    const rest = projects.filter((p) => !p.featured);

    return (
        <>
            <main>
                <section className="relative isolate overflow-hidden min-h-[75svh] flex flex-col items-center justify-center text-center gap-5 py-16 md:py-20 lg:py-24 px-6 md:px-12 xl:px-24 2xl:px-36">
                    <img
                        src="/images/projects/intro.webp"
                        alt=""
                        className="absolute inset-0 -z-10 w-full h-full object-cover object-bottom"
                    />
                    <div className="absolute inset-0 -z-10 bg-black/60" />

                    <h1 className="font-source-sans text-white uppercase tracking-[0.25em] text-sm md:text-base xl:text-lg font-normal">
                        Our Portfolio
                    </h1>
                    <div className="font-source-sans text-white/85 text-sm lg:text-base xl:text-lg leading-7 xl:leading-8 tracking-wide flex flex-col gap-3 max-w-6xl">
                        <p>
                            At Espacio Diseño, we take great pride in our impressive track record,
                            with a remarkable{" "}
                            <strong className="text-white font-semibold">
                                80% rate of repeat clients
                            </strong>
                            . This has also led to numerous referrals, as satisfied clients
                            recommend us to other companies, further expanding our network and
                            reinforcing our standing as a trusted fit-out and furniture contractor
                            within the industry.
                        </p>
                        <p className="italic">
                            This enduring trust has established us as a reliable partner for our
                            clients during every milestone, whether it be expansion, relocation, or
                            renovation.
                        </p>
                    </div>
                </section>

                {/* Featured projects */}
                {featured.length > 0 && (
                    <section
                        className="flex flex-col gap-10 pt-12 pb-16 md:pt-16 md:pb-20 px-6 md:px-12 xl:px-24 2xl:px-36"
                        aria-label="Featured projects"
                    >
                        <h2 className="font-montserrat font-light text-3xl md:text-4xl">
                            Featured Projects
                        </h2>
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
                                const paragraphs = bodyParagraphs(project.body);

                                return (
                                    <motion.div
                                        key={project._id}
                                        className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12"
                                        variants={FadeIn}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                    >
                                        <motion.div
                                            className={`w-full lg:w-[340px] aspect-[3/2] rounded-xl overflow-hidden shadow-lg flex-shrink-0 ${i % 2 ? "lg:order-2" : ""}`}
                                            variants={i % 2 ? SlideLeft : SlideRight}
                                        >
                                            {mediaSrc ? (
                                                <video
                                                    loop
                                                    autoPlay
                                                    muted
                                                    playsInline
                                                    className="w-full h-full object-cover"
                                                >
                                                    <source src={mediaSrc} />
                                                </video>
                                            ) : imgSrc ? (
                                                <img
                                                    src={imgSrc}
                                                    alt={imgAlt}
                                                    className="w-full h-full object-cover"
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
                                                    className="font-montserrat text-lg md:text-xl font-light"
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
                        </div>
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
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                            variants={StaggeredFadeIn}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            {rest.map((proj) => (
                                <motion.li
                                    key={proj._id}
                                    className="flex flex-col gap-3"
                                    variants={SlideUp}
                                >
                                    <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-md">
                                        {proj.videoUrl ? (
                                            <video className="w-full h-full object-cover" controls>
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
