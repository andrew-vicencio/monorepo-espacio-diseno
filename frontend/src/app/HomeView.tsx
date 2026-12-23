"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
    FadeIn,
    SlideUp,
    SlideRight,
    SlideLeft,
    SlideDown,
    revealViewport,
    slowly,
} from "@/components/animations/animations";
import Link from "next/link";
import type { SanityImageSource } from "@sanity/image-url";
import type { Consultation } from "@/lib/siteSettings";
import type { HomePage } from "@/lib/homePage";

import TestimonialCarousel, {
    type ITestimonial,
} from "@/components/home/testimonials/TestimonialCarousel";
import ServicesCarousel from "@/components/home/ServicesCarousel";
import CallToAction from "@/components/General/CTA/CallToAction";
import ClientCarousel from "@/components/home/ClientCarousel";
import ProductGrid from "@/components/home/ProductGrid";
import HeroComponent from "@/components/home/hero/hero";
import RenderSection from "@/components/home/RenderSection";

type SanityImage = SanityImageSource & { alt?: string };

type SanityClient = {
    _id: string;
    name: string;
    logo?: SanityImageSource;
};

type SanityProductCategory = {
    _id: string;
    title: string;
    slug: { current: string };
    image?: SanityImage;
};

const slowFadeIn = slowly(FadeIn);
const slowSlideDown = slowly(SlideDown);
const slowSlideUp = slowly(SlideUp);
const slowSlideLeft = slowly(SlideLeft);
const slowSlideRight = slowly(SlideRight);

interface HomeViewProps {
    content: HomePage;
    clients?: SanityClient[];
    productCategories?: SanityProductCategory[];
    testimonials: ITestimonial[];
    consultation: Consultation;
}

export default function HomeView({
    content,
    clients,
    productCategories,
    testimonials,
    consultation,
}: HomeViewProps) {
    const { intro, commitment, rendersSection } = content;

    return (
        <>
            <div>
                {/* Hero */}
                <HeroComponent hero={content.hero} />

                {/* Intro / Value prop break section */}
                <motion.section
                    className="py-16 lg:py-24 lg:flex lg:flex-row lg:items-stretch lg:bg-iced-green lg:px-12 xl:px-24 2xl:px-36 lg:gap-10"
                    aria-label="About Espacio Diseño"
                    initial="hidden"
                    whileInView="visible"
                    variants={slowFadeIn}
                    viewport={revealViewport}
                >
                    <motion.div className="flex flex-col justify-center gap-8 px-6 md:px-12 lg:px-0 lg:w-1/2 lg:gap-12">
                        <motion.div variants={slowSlideDown}>
                            {intro.eyebrow && (
                                <p className="font-source-sans text-espacio-red uppercase tracking-[0.2em] text-sm font-semibold mb-4">
                                    {intro.eyebrow}
                                </p>
                            )}
                            <h2 className="font-montserrat font-light tracking-wide text-2xl lg:text-3xl 2xl:text-4xl leading-snug">
                                {intro.heading}
                            </h2>
                        </motion.div>
                        <motion.div
                            variants={slowSlideUp}
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            <Link
                                href={intro.primaryButton.href}
                                className="inline-block text-center font-source-sans font-semibold uppercase tracking-wider text-sm text-white bg-espacio-red rounded-md px-8 py-4 border-2 border-espacio-red hover:bg-background hover:text-espacio-red transition-colors duration-200"
                            >
                                {intro.primaryButton.label}
                            </Link>
                            {intro.secondaryButton && (
                                <Link
                                    href={intro.secondaryButton.href}
                                    className="inline-block text-center font-source-sans font-semibold uppercase tracking-wider text-sm text-espacio-black rounded-md px-8 py-4 border-2 border-espacio-black hover:bg-espacio-black hover:text-background transition-colors duration-200"
                                >
                                    {intro.secondaryButton.label}
                                </Link>
                            )}
                        </motion.div>
                    </motion.div>
                    <motion.div
                        className="hidden lg:block flex-1 relative min-h-[50vh] bg-top bg-cover rounded-tl-xl rounded-tr-[90px] rounded-br-xl rounded-bl-[90px] overflow-hidden"
                        variants={slowSlideLeft}
                    >
                        <img
                            src={content.breakImage1.src}
                            alt={content.breakImage1.alt}
                            className="h-full w-full object-cover"
                            style={{ objectPosition: content.breakImage1.position }}
                            loading="lazy"
                        />
                    </motion.div>
                </motion.section>

                {/* Services */}
                <ServicesCarousel section={content.servicesSection} services={content.services} />

                {/* 3D Render gallery */}
                <section className="pb-20 bg-background" aria-label="Design renders">
                    <div className="px-6 md:px-12 xl:px-24 2xl:px-36 mb-10">
                        {rendersSection.eyebrow && (
                            <p className="font-source-sans text-espacio-red uppercase tracking-[0.2em] text-sm font-semibold mb-2">
                                {rendersSection.eyebrow}
                            </p>
                        )}
                        <h2 className="font-montserrat font-light text-3xl md:text-4xl tracking-wide">
                            {rendersSection.title}
                        </h2>
                    </div>
                    <RenderSection images={content.renders} />
                </section>

                {/* Second break section */}
                <motion.section
                    className="py-16 lg:py-24 lg:flex lg:flex-row lg:items-stretch lg:bg-iced-green lg:px-12 xl:px-24 2xl:px-36 lg:gap-10"
                    aria-label="Our commitment"
                    initial="hidden"
                    whileInView="visible"
                    viewport={revealViewport}
                    variants={slowFadeIn}
                >
                    <motion.div
                        className="flex flex-col justify-center gap-8 px-6 md:px-12 lg:px-0 lg:w-1/2 lg:gap-12 lg:order-2"
                        variants={slowSlideDown}
                    >
                        <div>
                            {commitment.eyebrow && (
                                <p className="font-source-sans text-espacio-red uppercase tracking-[0.2em] text-sm font-semibold mb-4">
                                    {commitment.eyebrow}
                                </p>
                            )}
                            <h2 className="font-montserrat font-light tracking-wide text-2xl lg:text-3xl 2xl:text-4xl leading-snug">
                                {commitment.heading}
                            </h2>
                        </div>
                        <motion.div variants={slowSlideUp}>
                            <Link
                                href={commitment.button.href}
                                className="inline-block text-center font-source-sans font-semibold uppercase tracking-wider text-sm text-white bg-espacio-red rounded-md px-8 py-4 border-2 border-espacio-red hover:bg-background hover:text-espacio-red transition-colors duration-200"
                            >
                                {commitment.button.label}
                            </Link>
                        </motion.div>
                    </motion.div>
                    <motion.div
                        className="hidden lg:block flex-1 relative min-h-[50vh] bg-top bg-cover rounded-tl-xl rounded-tr-[90px] rounded-br-xl rounded-bl-[90px] overflow-hidden lg:order-1"
                        variants={slowSlideRight}
                    >
                        <img
                            src={content.breakImage2.src}
                            alt={content.breakImage2.alt}
                            className="h-full w-full object-cover"
                            style={{ objectPosition: content.breakImage2.position }}
                            loading="lazy"
                        />
                    </motion.div>
                </motion.section>

                {/* Products */}
                <section className="py-20">
                    <ProductGrid heading={content.productsSection} categories={productCategories} />
                </section>

                {/* Products tagline */}
                <motion.div
                    className="px-6 md:px-12 xl:px-24 2xl:px-36 pb-8"
                    initial="hidden"
                    whileInView="visible"
                    viewport={revealViewport}
                >
                    <motion.p
                        variants={SlideRight}
                        className="font-source-sans font-light tracking-widest leading-8 text-lg lg:text-xl text-dark-grey border-l-4 border-espacio-green pl-6"
                    >
                        {content.productsTagline}
                    </motion.p>
                </motion.div>

                {/* Client logos */}
                <ClientCarousel heading={content.clientsSection} clients={clients} />

                {/* Testimonials */}
                <div className="mt-20">
                    <TestimonialCarousel
                        quotes={testimonials}
                        eyebrow={content.testimonialsSection.eyebrow}
                        title={content.testimonialsSection.title}
                    />
                </div>

                {/* Closing tagline */}
                <motion.div
                    className="px-6 md:px-12 xl:px-24 2xl:px-36 py-16"
                    initial="hidden"
                    whileInView="visible"
                    viewport={revealViewport}
                >
                    <motion.p
                        variants={SlideRight}
                        className="font-source-sans font-light tracking-widest leading-8 text-lg lg:text-xl text-dark-grey border-l-4 border-espacio-red pl-6"
                    >
                        {content.closingStatement}
                    </motion.p>
                </motion.div>
            </div>
            <CallToAction consultation={consultation} />
        </>
    );
}
