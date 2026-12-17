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
import EventStrip, { type CommunityEvent } from "@/components/about/EventStrip";
import FeaturedEngagement from "@/components/about/FeaturedEngagement";

const pagePadding = "px-6 md:px-12 xl:px-24 2xl:px-36";

const story = [
    "At Espacio Diseño, we believe that every space has the potential to inspire and elevate both creativity and productivity. Founded in 2005, we have dedicated ourselves to transforming environments into remarkable masterpieces that reflect the vision, brand identity and values of our clients. What started as a small endeavor has grown into a reputable furniture, design and fit-out firm, recognized for our innovative approach, transparency throughout the project, and unwavering commitment to ensure our clients are happy and satisfied with our work.",
    "Over the years, we have successfully executed numerous projects across various industries, consistently exceeding client expectations. We pride ourselves on going above and beyond to deliver tailored design space solutions that enhance functionality while showcasing remarkable design and craftmanship. By closely listening to our clients' needs and specifications, we ensure that every space we create aligns with their vision, boost productivity and reflect their identity.",
    "As we have grown, so has our expertise. We embrace the latest design trends and technologies, continually refining our methods to deliver exceptional results for our projects. Our dedicated team collaborates with you at every step, ensuring that each detail supports your vision.",
];

const communityPhoto = (n: string) => `/images/about/community/community-${n}.jpg`;

// Add a name to any event to show it on its card.
const events: CommunityEvent[] = [
    {
        image: communityPhoto("01"),
        alt: "Rotary Club of Taguig West members at an End Polio Now event",
    },
    { image: communityPhoto("02"), alt: "Volunteers with donated goods at a community outreach" },
    { image: communityPhoto("17"), alt: "Christmas gift giving at an elementary school" },
    { image: communityPhoto("10"), alt: "Volunteers handing out school bags" },
    { image: communityPhoto("11"), alt: "Tree planting at a community outreach" },
    { image: communityPhoto("09"), alt: "Donated rice and supplies ready for distribution" },
    { image: communityPhoto("13"), alt: "Children greeting volunteers at a school outreach" },
    { image: communityPhoto("05"), alt: "A child opening a gift at a community event" },
    { image: communityPhoto("16"), alt: "Students at a school outreach program" },
    { image: communityPhoto("04"), alt: "Guests at an art exhibit" },
    { image: communityPhoto("12"), alt: "Children and volunteers at a school outreach" },
    { image: communityPhoto("18"), alt: "Children with gifts at a community outreach" },
    { image: communityPhoto("06"), alt: "Guests at an art exhibit" },
];

const affiliates = [
    { img: "/images/about/affiliations/worldvision.png", title: "World Vision" },
    { img: "/images/about/affiliations/rotary.png", title: "Rotary Club of Taguig West" },
    { img: "/images/about/affiliations/british-chamber.png", title: "British Chamber of Commerce" },
    {
        img: "/images/about/affiliations/global-woman-club.png",
        title: "Global Woman Club of Manila",
    },
].map((affiliate) => ({
    ...affiliate,
    // Placeholder copy until the real descriptions arrive.
    description: `A short description of our work with ${affiliate.title}.`,
}));

const AboutView = () => (
    <main className="w-full">
        {/* Banner hero */}
        <div className="relative overflow-hidden">
            <img
                className="w-full max-h-[45vh] min-h-[32vh] object-cover object-[50%_31%]"
                style={{ filter: "brightness(0.75)" }}
                src="/images/about/banner.jpg"
                alt="Espacio Diseño office interior design Philippines"
            />
            <motion.div
                className={`absolute inset-0 pt-12 md:pt-20 ${pagePadding}`}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
            >
                <h1 className="font-montserrat text-white text-4xl md:text-5xl tracking-tight leading-tight">
                    About Us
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
                    Your Space, <br className="lg:hidden" />
                    Our Masterpiece.
                </h2>
                <p className="font-source-sans lg:text-lg text-dark-grey leading-relaxed">
                    Together, let&apos;s create a space that truly reflects your identity.
                </p>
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
                src="/images/about/office.png"
                alt="Espacio Diseño office interior"
                className="w-full lg:w-2/5 lg:self-stretch rounded-xl object-cover object-[55%_50%] shadow-lg"
                variants={SlideRight}
                loading="lazy"
            />
            <motion.div
                className="flex-1 flex flex-col gap-4 font-source-sans text-dark-grey leading-7 tracking-wide"
                variants={SlideDown}
            >
                {story.map((text, i) => (
                    <p key={i}>{text}</p>
                ))}
            </motion.div>
        </motion.section>

        {/* Company Values */}
        <section className={`mt-14 mb-12 lg:mt-20 lg:mb-20 ${pagePadding}`}>
            <CompanyValues />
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
                Be part of a <br /> winning team
            </motion.h2>
            <motion.div variants={SlideUp}>
                <Link
                    href="/careers"
                    className="inline-block font-source-sans font-semibold uppercase tracking-wider text-sm text-white bg-espacio-red border-2 border-espacio-red rounded-md px-6 py-3 hover:bg-white hover:text-espacio-red transition-colors duration-200"
                >
                    See Open Positions
                </Link>
            </motion.div>
        </motion.section>

        {/* Community Engagement */}
        <section className="lg:relative lg:h-[65vh] overflow-hidden">
            <img
                src="/images/about/community-break.jpg"
                alt="Espacio Diseño community engagement activities"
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
                    Community Engagement
                </h2>
                <p className="font-source-sans text-sm lg:text-base tracking-wide leading-7 text-dark-grey">
                    We sincerely express our heartfelt gratitude for the blessings we have received
                    over the years. We are honored to have earned the trust of numerous corporations
                    that have chosen us to implement their projects. The more projects awarded to
                    us, the greater our capacity to extend our support to the community. In
                    appreciation of this trust, we believe in sharing our blessings by{" "}
                    <strong className="font-bold text-espacio-black">PAYING IT FORWARD</strong> to
                    uplift and empower our society. Through partnerships with civic or humanitarian
                    organizations and NGOs, we strive to inspire change and build a brighter future
                    for all.
                </p>
            </motion.div>
        </section>

        <EventStrip events={events} />

        {/* Featured engagements, alternating sides */}
        <FeaturedEngagement
            title="Child Sponsorship"
            paragraphs={[
                "We proudly sponsor 11 children through World Vision, ensuring they have access to basic necessities, such as food, clean water, education and health care. By investing in their futures, we aim to break the cycle of poverty and empower the next generation to reach their full potential.",
            ]}
            images={[
                {
                    src: "/images/about/child-sponsorship.jpg",
                    alt: "Espacio Diseño child sponsorship through World Vision",
                },
                { src: communityPhoto("14"), alt: "The Espacio Diseño team with World Vision" },
                {
                    src: communityPhoto("15"),
                    alt: "Espacio Diseño with World Vision representatives",
                },
            ]}
        />
        {/* Placeholder copy until the second engagement's text arrives. */}
        <FeaturedEngagement
            reverse
            title="Featured Engagement"
            paragraphs={[
                "A short description of this engagement: who we partnered with, what we did and the difference it made.",
            ]}
            images={[
                { src: communityPhoto("03"), alt: "Students and volunteers at a school outreach" },
                {
                    src: communityPhoto("07"),
                    alt: "Volunteers giving school bags at Taloy Elementary School",
                },
                {
                    src: communityPhoto("08"),
                    alt: "School bag distribution at an elementary school",
                },
            ]}
        />

        {/* Break image */}
        <div className="overflow-hidden mt-8 lg:mt-10">
            <img
                src="/images/about/break.png"
                alt=""
                aria-hidden="true"
                className="max-h-[180px] lg:max-h-[35vh] w-full object-cover object-[50%_60%]"
                loading="lazy"
            />
        </div>

        {/* Affiliations */}
        <section className={`flex flex-col gap-6 py-12 lg:py-16 ${pagePadding}`}>
            <h2 className="font-montserrat text-3xl md:text-4xl font-light">Affiliations</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
                {affiliates.map(({ img, title, description }) => (
                    <motion.li
                        key={title}
                        className="flex flex-col gap-3 p-5 rounded-xl bg-light-grey/10"
                        variants={FadeIn}
                        initial="hidden"
                        whileInView="visible"
                        viewport={revealViewport}
                    >
                        <div className="h-20 px-4 rounded-lg bg-white flex items-center justify-center">
                            <img
                                src={img}
                                alt={`${title} logo`}
                                className="max-w-full max-h-12 object-contain"
                                loading="lazy"
                            />
                        </div>
                        <h3 className="font-montserrat">{title}</h3>
                        <p className="font-source-sans text-sm text-dark-grey leading-6">
                            {description}
                        </p>
                    </motion.li>
                ))}
            </ul>
        </section>
    </main>
);

export default AboutView;
