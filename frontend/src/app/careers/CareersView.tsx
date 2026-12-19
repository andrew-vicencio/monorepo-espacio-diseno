"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    FadeIn,
    revealViewport,
    SlideUp,
    StaggeredFadeIn,
} from "@/components/animations/animations";
import CompanyValues from "@/components/about/companyValues";
import Lines from "@/components/General/Lines";
import SimpleText from "@/components/General/SimpleText";
import TestimonialCarousel from "@/components/home/testimonials/TestimonialCarousel";
import type { AboutPage } from "@/lib/aboutPage";
import type { CareersPage } from "@/lib/careersPage";

const pagePadding = "px-6 md:px-12 xl:px-24 2xl:px-36";
const headingClass = "font-montserrat text-3xl lg:text-4xl font-semibold";
const introClass = "font-source-sans text-dark-grey leading-7 tracking-wide lg:text-lg max-w-4xl";

// Names the job board a listing lives on, for the link label.
const boardName = (url: string) =>
    /linkedin\./.test(url)
        ? "LinkedIn"
        : /jobstreet\./.test(url)
          ? "JobStreet"
          : /indeed\./.test(url)
            ? "Indeed"
            : undefined;

type CareersViewProps = { content: CareersPage; values: AboutPage["values"]; email: string };

const CareersView = ({ content, values, email }: CareersViewProps) => {
    const { title, heroImage, team, culture, joinBand, benefits, positions } = content;

    const scrollToPositions = (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        document.getElementById("open-positions")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <main className="w-full">
            {/* Banner hero */}
            <div className="relative overflow-hidden">
                <img
                    className="w-full h-[40vh] min-h-[240px] object-cover object-[50%_31%]"
                    style={{ filter: "brightness(0.75)", objectPosition: heroImage.position }}
                    src={heroImage.src}
                    alt={heroImage.alt}
                />
                <motion.div
                    className={`absolute inset-0 pt-12 md:pt-20 ${pagePadding}`}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    <h1 className="font-montserrat text-white text-4xl md:text-5xl tracking-tight leading-tight">
                        {title}
                    </h1>
                </motion.div>
            </div>

            {/* Company Values */}
            <section className={`mt-12 mb-12 lg:mt-20 lg:mb-16 ${pagePadding}`}>
                <CompanyValues heading={values.title} values={values.items} />
            </section>

            <TestimonialCarousel quotes={team.items} title={team.title} spread />

            {/* Our Culture */}
            <section className={`flex flex-col gap-6 lg:gap-8 py-12 lg:py-20 ${pagePadding}`}>
                <h2 className={headingClass}>{culture.title}</h2>
                {culture.intro && <p className={introClass}>{culture.intro}</p>}
                <motion.ul
                    className="self-center grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 w-full md:w-3/4 text-center mt-2"
                    variants={StaggeredFadeIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={revealViewport}
                >
                    {culture.items.map(({ title, description }) => (
                        <motion.li key={title} className="flex flex-col" variants={SlideUp}>
                            <h3 className="font-montserrat text-lg">{title}</h3>
                            {description && (
                                <p className="text-sm lg:text-base text-dark-grey">{description}</p>
                            )}
                        </motion.li>
                    ))}
                </motion.ul>
            </section>

            {/* Join band */}
            <motion.section
                className="w-full flex flex-col justify-center items-center gap-6 bg-espacio-green py-12 md:py-14"
                initial="hidden"
                whileInView="visible"
                viewport={revealViewport}
                aria-labelledby="join-heading"
            >
                <motion.h2
                    id="join-heading"
                    variants={FadeIn}
                    className="px-6 text-center font-montserrat text-white text-3xl md:text-4xl lg:text-5xl font-light leading-tight"
                >
                    <Lines text={joinBand.heading} />
                </motion.h2>
                <motion.div variants={SlideUp}>
                    <a
                        href="#open-positions"
                        onClick={scrollToPositions}
                        className="inline-block font-source-sans font-semibold uppercase tracking-wider text-sm text-white bg-espacio-red border-2 border-espacio-red rounded-md px-6 py-3 hover:bg-white hover:text-espacio-red transition-colors duration-200"
                    >
                        {joinBand.buttonLabel}
                    </a>
                </motion.div>
            </motion.section>

            {/* Benefits */}
            <section className={`flex flex-col gap-6 lg:gap-8 py-12 lg:py-20 ${pagePadding}`}>
                <h2 className={headingClass}>{benefits.title}</h2>
                {benefits.intro && (
                    <div className={`flex flex-col gap-4 ${introClass}`}>
                        <SimpleText
                            value={benefits.intro}
                            strongClassName="font-semibold uppercase text-espacio-black"
                        />
                    </div>
                )}
                <motion.ul
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mt-2"
                    variants={StaggeredFadeIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={revealViewport}
                >
                    {benefits.items.map(({ title, details }) => (
                        <motion.li
                            key={title}
                            variants={SlideUp}
                            className="flex flex-col gap-3 rounded-xl bg-iced-green p-6"
                        >
                            <h3 className="font-montserrat text-lg leading-snug">{title}</h3>
                            {details && details.length > 0 && (
                                <ul className="flex flex-col gap-1 list-disc pl-5 marker:text-espacio-green font-source-sans text-sm text-dark-grey leading-6">
                                    {details.map((detail) => (
                                        <li key={detail}>{detail}</li>
                                    ))}
                                </ul>
                            )}
                        </motion.li>
                    ))}
                </motion.ul>
            </section>

            {/* Open Positions */}
            <section
                id="open-positions"
                className={`scroll-mt-28 flex flex-col gap-6 pb-16 lg:pb-24 ${pagePadding}`}
            >
                <h2 className={`${headingClass} border-t border-slate-200 pt-12 lg:pt-16`}>
                    {positions.title}
                </h2>
                {positions.jobs.length > 0 ? (
                    <ul className="flex flex-col divide-y divide-slate-200 border-y border-slate-200">
                        {positions.jobs.map(({ _key, title, department, url }) => {
                            const board = boardName(url);

                            return (
                                <li key={_key}>
                                    <a
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 py-5"
                                    >
                                        <span className="flex-1 font-montserrat text-lg group-hover:text-espacio-red transition-colors">
                                            {title}
                                        </span>
                                        <span className="sm:w-48 font-source-sans text-sm text-light-grey">
                                            {department}
                                        </span>
                                        <span className="font-source-sans text-sm font-semibold text-espacio-red">
                                            {board ? `View on ${board}` : "View job"} ↗
                                        </span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                ) : (
                    <p className={introClass}>
                        {positions.emptyText}{" "}
                        <a
                            href={`mailto:${email}`}
                            className="text-espacio-red underline underline-offset-4"
                        >
                            {email}
                        </a>
                        .
                    </p>
                )}
            </section>
        </main>
    );
};

export default CareersView;
