"use client";

import * as React from "react";
import CallToAction from "@/components/General/CTA/CallToAction";
import ExpandableText from "@/components/General/ExpandableText";
import PageHero from "@/components/General/PageHero";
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
import {
    faArrowsSplitUpAndLeft,
    faClipboardCheck,
    faCompassDrafting,
    faListCheck,
    faMagnifyingGlassChart,
    faPenFancy,
    faRankingStar,
    faRulerCombined,
    type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import type { SanityImageSource } from "@sanity/image-url";
import { urlFor } from "@/lib/sanityImage";
import type { Consultation } from "@/lib/siteSettings";

export interface Service {
    title: string;
    description: string[];
    img?: string;
}

type Advantage = { icon: IconDefinition; title: string; description: string[] };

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

type ResolvedService = { title: string; description: string[]; img?: string; alt: string };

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
                    className="absolute inset-0 -z-10 bg-nude shadow-[0_0_48px_-4px_rgba(236,32,39,0.3),0_0_16px_-2px_rgba(0,0,0,0.12)]"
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
                        fadeClassName={hasBand ? "from-nude" : "from-white"}
                    />
                )}
            </motion.div>
        </motion.div>
    );
};

const ServicesView = ({
    services,
    consultation,
}: {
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
                  alt: s.image?.alt ?? s.title,
              }))
            : staticServices.map((s) => ({ ...s, alt: s.title }));

    const advantages: Advantage[] = [
        {
            icon: faListCheck,
            title: "Track Record",
            description: [
                "We have been in the business since 2005, gaining valuable knowledge and experience in designing and building a variety of work environments and space solutions. Our expertise allows us to deliver high-quality work and handle complex projects efficiently.",
            ],
        },
        {
            icon: faPenFancy,
            title: "Design Creativity",
            description: [
                "We have our own team of talented designers and architects. They possess a strong design sense and the ability to create innovative and visually appealing spaces. We do not outsource the design process.",
            ],
        },
        {
            icon: faRulerCombined,
            title: "Construction & Project Management Excellence",
            description: [
                "With efficient business processes and strong coordination skills, we ensure that projects are delivered on time and to our client's satisfaction.",
            ],
        },
        {
            icon: faCompassDrafting,
            title: "Quality Craftmanship & Materials",
            description: [
                "We prioritize the use of high-quality materials and excellent craftsmanship in the construction phase of the project.",
            ],
        },
        {
            icon: faRankingStar,
            title: "Customer Satisfaction",
            description: [
                "We highly value customer satisfaction and strive to exceed client expectations. We maintain strong relationships with clients, seek feedback, and make improvements based on their input.",
            ],
        },
        {
            icon: faArrowsSplitUpAndLeft,
            title: "Adaptability & Flexibility",
            description: [
                "We can handle various types of projects, accommodate changes and modifications, and adjust our approach based on client feedback or unforeseen circumstances.",
            ],
        },
        {
            icon: faMagnifyingGlassChart,
            title: "Transparency and Integrity",
            description: [
                "We provide clear and detailed project proposals and contracts. We are also honest and upfront about any challenges or limitations that may arise during construction.",
            ],
        },
        {
            icon: faClipboardCheck,
            title: "Compliance and Regulations",
            description: [
                "We ensure compliance of building codes, construction guidelines, and safety regulations.",
            ],
        },
    ];

    return (
        <>
            <main>
                <PageHero title="Our Services" image="/images/services/Photo Intro Services.jpg">
                    <p>
                        Espacio Diseño, Inc is a proudly homegrown Filipino design and fit-out
                        contractor, specializing in creating innovative and functional corporate and
                        commercial environments. With deep roots in the local design landscape, we
                        have also established ourselves as a premier provider of Ergonomic, Modular
                        &amp; Customized Furniture. Our commitment to quality and precision is
                        reflected in every project we undertake — whether it&apos;s designing modern
                        office environments or delivering tailored furniture solutions that meet our
                        clients&apos; unique needs. From design concept development and space
                        planning to material selection and sourcing, we handle every stage of the
                        design process with meticulous attention to detail.
                    </p>
                </PageHero>

                {/* Unmatched Advantages */}
                <section
                    className="flex flex-col gap-6 md:gap-8 pt-12 pb-16 md:pt-16 md:pb-20 px-6 md:px-12 xl:px-24 2xl:px-36"
                    aria-label="Our advantages"
                >
                    <motion.div
                        className="flex flex-col gap-3"
                        variants={Stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={revealViewport}
                    >
                        <motion.h2
                            className="font-montserrat uppercase text-xl md:text-3xl"
                            variants={SlideDown}
                        >
                            Unmatched Advantages
                        </motion.h2>
                        <motion.p
                            className="font-light leading-7 tracking-widest md:text-lg md:tracking-[0.15em] md:w-3/4"
                            variants={SlideRight}
                        >
                            Partnering with Espacio Diseño Inc. for your space solutions—whether in
                            design, fit-out, or furniture—ensures you will experience unparalleled
                            advantages.
                        </motion.p>
                    </motion.div>
                    <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
                        {advantages.map(({ icon, title, description }, i) => (
                            // Own trigger per item, so each row fades in together.
                            <motion.li
                                key={i}
                                className="flex flex-col gap-3"
                                variants={FadeIn}
                                initial="hidden"
                                whileInView="visible"
                                viewport={revealViewport}
                            >
                                <div className="h-16 lg:h-20 flex justify-center items-center">
                                    <FontAwesomeIcon className="text-4xl lg:text-5xl" icon={icon} />
                                </div>
                                <h3 className="font-montserrat uppercase text-base font-light tracking-widest">
                                    {title}
                                </h3>
                                <p className="text-dark-grey text-sm leading-6">{description}</p>
                            </motion.li>
                        ))}
                    </ul>
                </section>

                {/* Services detail */}
                <section className="flex flex-col pb-16 md:pb-20" aria-label="Service details">
                    <motion.h2
                        className="font-montserrat font-light text-3xl md:text-4xl px-6 md:px-12 xl:px-24 2xl:px-36"
                        variants={SlideUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={revealViewport}
                    >
                        End-to-End Solutions
                    </motion.h2>
                    <div className="flex flex-col">
                        {resolvedServices.map((service, i) => (
                            <ServiceRow key={i} service={service} index={i} />
                        ))}
                    </div>
                </section>
            </main>
            <CallToAction consultation={consultation} />
        </>
    );
};

export default ServicesView;
