"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import clsx from "clsx";
import {
    FadeIn,
    revealViewport,
    SlideDown,
    SlideRight,
    SlideUp,
} from "@/components/animations/animations";
import CompanyValues from "@/components/about/companyValues";
import EventStrip from "@/components/about/EventStrip";
import FeaturedEngagement from "@/components/about/FeaturedEngagement";
import SimpleText from "@/components/General/SimpleText";
import type { AboutPage } from "@/lib/aboutPage";

const pagePadding = "px-6 md:px-12 xl:px-24 2xl:px-36";

// A break per line of the field; the space keeps words apart where the break is hidden.
const Lines = ({ text, breakClass }: { text: string; breakClass?: string }) =>
    text.split("\n").map((line, i) => (
        <React.Fragment key={i}>
            {i > 0 && (
                <>
                    {" "}
                    <br className={breakClass} />
                </>
            )}
            {line}
        </React.Fragment>
    ));

const AboutView = ({ content }: { content: AboutPage }) => {
    const { tagline, values, careersBand, community, affiliations } = content;

    return (
        <main className="w-full">
            {/* Banner hero */}
            <div className="relative overflow-hidden">
                <img
                    className="w-full max-h-[45vh] min-h-[32vh] object-cover object-[50%_31%]"
                    style={{ filter: "brightness(0.75)" }}
                    src={content.banner.src}
                    alt={content.banner.alt}
                />
                <motion.div
                    className={`absolute inset-0 pt-12 md:pt-20 ${pagePadding}`}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    <h1 className="font-montserrat text-white text-4xl md:text-5xl tracking-tight leading-tight">
                        {content.title}
                    </h1>
                </motion.div>
            </div>

            {/* Tagline */}
            <section className={`flex justify-center mt-10 lg:mt-14 ${pagePadding}`}>
                <motion.div
                    className="font-montserrat font-light tracking-wider flex flex-col gap-4 lg:gap-6 lg:w-2/3"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    <h2 className="text-2xl lg:text-4xl leading-tight">
                        <Lines text={tagline.heading} breakClass="lg:hidden" />
                    </h2>
                    {tagline.text && (
                        <p className="font-source-sans lg:text-lg text-dark-grey leading-relaxed">
                            {tagline.text}
                        </p>
                    )}
                </motion.div>
            </section>

            {/* Company story */}
            <motion.section
                className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-12 mt-10 lg:mt-14 ${pagePadding}`}
                variants={FadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={revealViewport}
            >
                <motion.img
                    src={content.storyImage.src}
                    alt={content.storyImage.alt}
                    className="w-full lg:w-2/5 lg:self-stretch rounded-xl object-cover object-[55%_50%] shadow-lg"
                    variants={SlideRight}
                    loading="lazy"
                />
                <motion.div
                    className="flex-1 flex flex-col gap-4 font-source-sans text-dark-grey leading-7 tracking-wide"
                    variants={SlideDown}
                >
                    <SimpleText value={content.story} />
                </motion.div>
            </motion.section>

            {/* Company Values */}
            <section className={`mt-14 mb-12 lg:mt-20 lg:mb-20 ${pagePadding}`}>
                <CompanyValues heading={values.title} values={values.items} />
            </section>

            {/* Careers CTA */}
            <motion.section
                className="w-full flex flex-col justify-center items-center gap-6 bg-espacio-green py-12 md:py-14"
                initial="hidden"
                whileInView="visible"
                viewport={revealViewport}
                aria-label="Join our team"
            >
                <motion.h2
                    variants={FadeIn}
                    className="px-6 text-center font-montserrat text-white text-3xl md:text-4xl lg:text-5xl font-light leading-tight"
                >
                    <Lines text={careersBand.heading} />
                </motion.h2>
                <motion.div variants={SlideUp}>
                    <Link
                        href={careersBand.button.href}
                        className="inline-block font-source-sans font-semibold uppercase tracking-wider text-sm text-white bg-espacio-red border-2 border-espacio-red rounded-md px-6 py-3 hover:bg-white hover:text-espacio-red transition-colors duration-200"
                    >
                        {careersBand.button.label}
                    </Link>
                </motion.div>
            </motion.section>

            {/* Community Engagement */}
            <section className="lg:relative lg:h-[65vh] overflow-hidden">
                <img
                    src={content.communityImage.src}
                    alt={content.communityImage.alt}
                    className="w-full max-h-[65vh] object-cover object-center"
                    loading="lazy"
                />
                <motion.div
                    className={clsx(
                        "px-6 py-10",
                        "flex flex-col gap-3 lg:gap-4",
                        "text-espacio-black bg-white/85 backdrop-blur-sm",
                        "lg:absolute lg:bottom-[15%] lg:left-24 xl:left-36 lg:w-1/2 lg:px-12 lg:py-10",
                        "lg:rounded-tr-xl lg:rounded-tl-[90px] lg:rounded-bl-xl lg:rounded-br-[90px]",
                    )}
                    variants={FadeIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={revealViewport}
                >
                    <h2 className="font-montserrat text-2xl tracking-tight lg:text-3xl font-light">
                        {community.title}
                    </h2>
                    <SimpleText
                        value={community.text}
                        className="font-source-sans text-sm lg:text-base tracking-wide leading-7 text-dark-grey"
                    />
                </motion.div>
            </section>

            <EventStrip events={content.events} />

            {/* Featured engagements, alternating sides */}
            {content.engagements.map((engagement, i) => (
                <FeaturedEngagement
                    key={i}
                    reverse={i % 2 === 1}
                    title={engagement.title}
                    text={engagement.text}
                    images={engagement.photos}
                />
            ))}

            {/* Break image */}
            <div className="overflow-hidden mt-8 lg:mt-10">
                <img
                    src={content.decorativeImage.src}
                    alt=""
                    aria-hidden="true"
                    className="max-h-[180px] lg:max-h-[35vh] w-full object-cover object-[50%_60%]"
                    loading="lazy"
                />
            </div>

            {/* Affiliations */}
            <section className={`flex flex-col gap-6 py-12 lg:py-16 ${pagePadding}`}>
                <h2 className="font-montserrat text-3xl md:text-4xl font-light">
                    {affiliations.title}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
                    {affiliations.items.map(({ logo, name, description }) => (
                        <motion.li
                            key={name}
                            className="flex flex-col gap-3 p-5 rounded-xl bg-light-grey/10"
                            variants={FadeIn}
                            initial="hidden"
                            whileInView="visible"
                            viewport={revealViewport}
                        >
                            <div className="h-20 px-4 rounded-lg bg-white flex items-center justify-center">
                                <img
                                    src={logo.src}
                                    alt={logo.alt}
                                    className="max-w-full max-h-12 object-contain"
                                    loading="lazy"
                                />
                            </div>
                            <h3 className="font-montserrat">{name}</h3>
                            {description && (
                                <p className="font-source-sans text-sm text-dark-grey leading-6">
                                    {description}
                                </p>
                            )}
                        </motion.li>
                    ))}
                </ul>
            </section>
        </main>
    );
};

export default AboutView;
