"use client";

import * as React from "react";
import CallToAction from "@/components/General/CTA/CallToAction";
import ExpandableText from "@/components/General/ExpandableText";
import PageHero from "@/components/General/PageHero";
import SimpleText from "@/components/General/SimpleText";
import { motion } from "framer-motion";
import {
    FadeIn,
    revealViewport,
    SlideDown,
    SlideLeft,
    SlideRight,
    SlideUp,
    Stagger,
} from "@/components/animations/animations";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { slugify } from "@/utils/utils";
import type { SanityImageSource } from "@sanity/image-url";
import { focusPosition, urlFor } from "@/lib/sanityImage";
import type { ServicesPage } from "@/lib/servicesPage";
import type { Consultation } from "@/lib/siteSettings";

export interface Service {
    title: string;
    description: string[];
    img?: string;
}

type SanityService = {
    _id: string;
    title: string;
    description?: string[];
    image?: SanityImageSource & { alt?: string };
};

const staticServices: Service[] = [
    {
        title: "Design & Planning",
        description: [
            "Our team performs a comprehensive assessment of the space, and after a collaborative discussion with our clients to grasp their specifications and functional needs, our creative team then crafts detailed space planning and design solutions, which include 3D rendering, 3D video walkthrough, materials, finishes and furniture specifications. Additionally, we provide a detailed cost analysis of the project for the client's budget consideration.",
        ],
        img: "/images/services/Service Page/Service 1.jpeg",
    },
    {
        title: "Interior Fit-Out & Project Management",
        description: [
            "After the approval of the floor plan, design and cost proposal, we move forward with the construction and execution of our client's vision, which includes the installation of walls, ceilings, flooring, lighting, and other design elements. We also implement engineering works to ensure that the space is fully functional, including mechanical systems, electrical layouts, structured cabling, plumbing, security systems, and fire safety measures.",
            "Our Construction and Project Management team is dedicated to meet tight deadlines. We establish a detailed timeline prior to implementation to effectively manage client expectations, coordinate with suppliers, and hold regular meetings with our clients to ensure everything stays on track and aligns with their vision.",
        ],
        img: "/images/services/Service Page/service 2 .png",
    },
    {
        title: "Ergonomic & Modular Furniture",
        description: [
            "What sets Espacio Diseño apart from other contractors is our exclusive range of modular and ergonomic furniture. We offer a wide range of modular products for tables, partitions, storage, and ergonomic chairs. Our products prioritize comfort, functionality, and style.",
        ],
        img: "/images/services/Service Page/service 3.jpg",
    },
    {
        title: "Custom Furniture & Specialty Products",
        description: [
            "We also specialize in designing and producing customized furniture, thanks to our own dedicated production line. This allows us to create unique pieces tailored specifically for your space and needs. We also offer a wide range of carpets and window blinds as part of our specialty products.",
        ],
        img: "/images/services/Service Page/Service 4.jpg",
    },
    {
        title: "Allied Facilities Management Services",
        description: [
            "We provide comprehensive services to businesses in the Facilities Management sector, addressing all the needs and requirements of the facilities under their care. As their service partner, our offerings encompass a wide range of solutions, covering everything from repair and maintenance to space optimization and tailored solutions for unique requirements of each facility.",
        ],
        img: "/images/services/Service Page/Services 5.png",
    },
];

type ResolvedService = {
    title: string;
    description: string[];
    img?: string;
    position?: string;
    alt: string;
};

// Every other row sits on a floating cream band that fades in with its content.
const ServiceRow = ({ service, index }: { service: ResolvedService; index: number }) => {
    const hasBand = index % 2 === 1;

    return (
        // The Home page's service cards link here; scroll-mt clears the sticky menu bar.
        <motion.div
            id={slugify(service.title)}
            className={`relative flex flex-col lg:flex-row items-center gap-8 lg:gap-12 scroll-mt-24 ${index === 0 ? "pt-10 md:pt-14" : "pt-14 md:pt-20"} pb-14 md:pb-20 px-6 md:px-12 xl:px-24 2xl:px-36 ${hasBand ? "z-10" : ""}`}
            variants={Stagger}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
        >
            {hasBand && (
                <motion.div
                    aria-hidden
                    className="absolute inset-0 -z-10 bg-nude shadow-[0_0_48px_-4px_rgba(236,32,39,0.3),0_0_16px_-2px_rgba(0,0,0,0.12)] dark:border-y dark:border-line dark:shadow-[0_0_32px_rgba(0,0,0,0.6)]"
                    variants={FadeIn}
                />
            )}
            <motion.div
                className={`w-full lg:w-[340px] aspect-[3/2] rounded-xl overflow-hidden shadow-lg flex-shrink-0 ${hasBand ? "lg:order-2" : ""}`}
                variants={hasBand ? SlideLeft : SlideRight}
            >
                <img
                    src={service.img}
                    alt={service.alt}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: service.position }}
                    loading="lazy"
                />
            </motion.div>
            <motion.div
                className="flex-1 flex flex-col gap-6"
                variants={hasBand ? SlideRight : SlideLeft}
            >
                <h3 className="font-montserrat text-lg md:text-xl font-light">{service.title}</h3>
                {service.description.length > 0 && (
                    <ExpandableText
                        paragraphs={service.description}
                        fadeClassName={hasBand ? "from-nude" : "from-background"}
                    />
                )}
            </motion.div>
        </motion.div>
    );
};

const ServicesView = ({
    content,
    services,
    consultation,
}: {
    content: ServicesPage;
    services?: SanityService[];
    consultation: Consultation;
}) => {
    const resolvedServices: ResolvedService[] =
        services && services.length > 0
            ? services.map((s) => ({
                  title: s.title,
                  description: s.description ?? [],
                  img: s.image
                      ? urlFor(s.image).width(800).format("webp").quality(80).url()
                      : undefined,
                  position: focusPosition(s.image),
                  alt: s.image?.alt ?? "",
              }))
            : staticServices.map((s) => ({ ...s, alt: "" }));

    return (
        <>
            <div>
                <PageHero
                    title={content.title}
                    image={content.heroImage.src}
                    imageFocus={content.heroImage.position}
                >
                    {content.intro && <SimpleText value={content.intro} />}
                </PageHero>

                {/* Unmatched Advantages */}
                <section
                    className="flex flex-col gap-6 md:gap-8 pt-12 pb-16 md:pt-16 md:pb-20 px-6 md:px-12 xl:px-24 2xl:px-36"
                    aria-labelledby="advantages-heading"
                >
                    <motion.div
                        className="flex flex-col gap-3"
                        variants={Stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={revealViewport}
                    >
                        <motion.h2
                            id="advantages-heading"
                            className="font-montserrat uppercase text-xl md:text-3xl"
                            variants={SlideDown}
                        >
                            {content.advantages.title}
                        </motion.h2>
                        {content.advantages.intro && (
                            <motion.p
                                className="font-light leading-7 tracking-widest md:text-lg md:tracking-[0.15em] md:w-3/4"
                                variants={SlideRight}
                            >
                                {content.advantages.intro}
                            </motion.p>
                        )}
                    </motion.div>
                    <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
                        {content.advantages.items?.map(({ _key, icon, title, description }) => (
                            // Own trigger per item, so each row fades in together.
                            <motion.li
                                key={_key}
                                className="flex flex-col gap-3"
                                variants={FadeIn}
                                initial="hidden"
                                whileInView="visible"
                                viewport={revealViewport}
                            >
                                <div className="h-16 lg:h-20 flex justify-center items-center">
                                    {icon && (
                                        <FontAwesomeIcon
                                            className="text-4xl lg:text-5xl"
                                            icon={icon}
                                        />
                                    )}
                                </div>
                                <h3 className="font-montserrat uppercase text-base font-light tracking-widest">
                                    {title}
                                </h3>
                                {description && (
                                    <p className="text-dark-grey text-sm leading-6">
                                        {description}
                                    </p>
                                )}
                            </motion.li>
                        ))}
                    </ul>
                </section>

                {/* Services detail */}
                <section
                    className="flex flex-col pb-16 md:pb-20"
                    aria-labelledby="services-heading"
                >
                    <motion.h2
                        id="services-heading"
                        className="font-montserrat font-light text-3xl md:text-4xl px-6 md:px-12 xl:px-24 2xl:px-36"
                        variants={SlideUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={revealViewport}
                    >
                        {content.servicesHeading}
                    </motion.h2>
                    <div className="flex flex-col">
                        {resolvedServices.map((service, i) => (
                            <ServiceRow key={i} service={service} index={i} />
                        ))}
                    </div>
                </section>
            </div>
            <CallToAction consultation={consultation} />
        </>
    );
};

export default ServicesView;
