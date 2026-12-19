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
import TestimonialCarousel, {
    type ITestimonial,
} from "@/components/home/testimonials/TestimonialCarousel";
import type { Job } from "@/data/types";

const pagePadding = "px-6 md:px-12 xl:px-24 2xl:px-36";
const headingClass = "font-montserrat text-3xl lg:text-4xl font-semibold";
const introClass = "font-source-sans text-dark-grey leading-7 tracking-wide lg:text-lg max-w-4xl";

const teamPhoto = (slug: string) => `/images/careers/team/${slug}.jpg`;

const teamTestimonials: ITestimonial[] = [
    {
        name: "Michael Sulla",
        position: "Junior Project Planning Architect",
        photo: teamPhoto("michael-sulla"),
        quote: [
            "As a fresh graduate, without a single job experience in the construction industry, I lacked confidence in my abilities to design and manage real projects. But Espacio Diseño Inc. saw potential in me that I didn’t see in myself before. Espacio Diseño Inc. taught me everything I know about the industry, and with their help, I can now handle projects by myself.",
        ],
    },
    {
        name: "Ronalee Ruanto",
        position: "Business Development Manager",
        photo: teamPhoto("ronalee-ruanto"),
        quote: [
            "Working at Espacio Diseño Inc. has been a transformative experience that has greatly enhanced my career. The company's vibrant culture fosters creativity and collaboration, allowing me to tackle diverse design projects that expand my skills and versatility. With strong support from leadership and numerous professional development opportunities—like workshops and mentorship—I have gained valuable insights and confidence in my abilities. Additionally, the chance to network with other industry professionals has broadened my connections and knowledge of current trends. Overall, Espacio Diseño has provided the perfect environment for my growth in the furniture and design field.",
        ],
    },
    {
        name: "Nikko Agno",
        position: "Construction & Implementation Manager",
        photo: teamPhoto("nikko-agno"),
        quote: [
            "The opportunity to continuously learn and grow is what makes working at Espacio Diseño a great experience. I am thankful for the trust I received from everyone which gives me confidence in taking on the responsibility of taking charge in the implementation of our projects and come up with innovative solutions to problems. Being regularly exposed to new challenges allows me to develop both professionally and personally.",
        ],
    },
    {
        name: "Alexies Dela Cruz",
        position: "Junior Project Planning Architect",
        photo: teamPhoto("alexies-dela-cruz"),
        quote: [
            "As an architect and employee of Espacio Diseño, I enjoy being able to share my knowledge and skills with the team as well as learning so much from them. I also get to meet different people in the industry- all of which contribute to my growth as an individual and as part of Espacio Diseño.",
        ],
    },
    {
        name: "Ricardo Mergal",
        position: "Installer",
        photo: teamPhoto("ricardo-mergal"),
        quote: [
            "Malaki ang pasasalamat ko sa Espacio Diseño Inc. dahil malaki ang naitulong nila upang mataguyod ko ang aking pamilya. Dito ko lang din naramdaman ang magagandang benepisyo para sa mga empleyado. Higit sa lahat, masaya magtrabaho sa Espacio Diseño Inc. dahil lahat kami ay maganda makitungo sa isa’t-isa.",
            "[I am grateful to Espacio Diseño Inc. because they helped me provide for my family. This is also where I felt the good benefits for the employees. Most of all, it is nice to work in Espacio Diseño Inc. because all of us treats each other well.]",
        ],
    },
];

const culture = [
    {
        title: "Beautiful & Vibrant Work Environment",
        description:
            "Espacio Diseño prioritizes aesthetics and functionality in its workspace, creating an inspiring environment that encourages creativity and collaboration.",
    },
    {
        title: "Work Hard, Play Hard",
        description:
            "Although our projects can be demanding with tight deadlines, we emphasize balance by providing fun activities that allow our employees to unwind and relax.",
    },
    {
        title: "Excellence",
        description:
            "We are committed to maintain high standards and to look for ways to continuously enhance the quality of our work.",
    },
    {
        title: "Passion",
        description:
            "We love what we do, and our enthusiasm fuels motivation and engagement, which contributes to the overall productivity of Espacio Diseño.",
    },
    {
        title: "Diversity",
        description:
            "We value different perspectives and backgrounds, promoting inclusivity and enriching the creative process.",
    },
    {
        title: "Out of the Box Thinking",
        description:
            "We encourage creative thinking, explore new ideas and embrace innovative problem-solving. By valuing original solutions and unique approaches to challenges, we cultivate a thriving workplace where innovation thrives.",
    },
];

const benefits: { title: string; details?: string[] }[] = [
    { title: "Retirement Planning" },
    { title: "Health Insurance Plan", details: ["HMO"] },
    {
        title: "Professional Development",
        details: ["Seminars/Training", "Mentorship", "Internship"],
    },
    {
        title: "Employee Recognition",
        details: ["Loyalty Service Reward", "Employees of the Year"],
    },
    {
        title: "Financial Assistance",
        details: [
            "Salary Loan, Zero Interest",
            "Funeral Assistance",
            "Death Benefit",
            "Maternity Benefit",
        ],
    },
    { title: "Birthday Incentives", details: ["Paid Birthday Leave"] },
    {
        title: "Nutrition",
        details: [
            "Free lunch, twice a month",
            "Full pantry - free snacks, tea, coffee",
            "Overtime Meal Allowance",
        ],
    },
    { title: "Employee Socials", details: ["Espacio Night", "Espacio Events"] },
];

// Names the job board a listing lives on, for the link label.
const boardName = (url: string) =>
    /linkedin\./.test(url)
        ? "LinkedIn"
        : /jobstreet\./.test(url)
          ? "JobStreet"
          : /indeed\./.test(url)
            ? "Indeed"
            : undefined;

const CareersView = ({ jobs }: { jobs: Job[] }) => {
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
                    style={{ filter: "brightness(0.75)" }}
                    src="/images/lounge.jpg"
                    alt=""
                />
                <motion.div
                    className={`absolute inset-0 pt-12 md:pt-20 ${pagePadding}`}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    <h1 className="font-montserrat text-white text-4xl md:text-5xl tracking-tight leading-tight">
                        Careers
                    </h1>
                </motion.div>
            </div>

            {/* Company Values */}
            <section className={`mt-12 mb-12 lg:mt-20 lg:mb-16 ${pagePadding}`}>
                <CompanyValues />
            </section>

            <TestimonialCarousel
                quotes={teamTestimonials}
                title="What Our Team Says"
                eyebrow={false}
                label="Team testimonials"
                spread
            />

            {/* Our Culture */}
            <section className={`flex flex-col gap-6 lg:gap-8 py-12 lg:py-20 ${pagePadding}`}>
                <h2 className={headingClass}>Our Culture</h2>
                <p className={introClass}>
                    Our collaborative and creative environment fosters a culture of continuous
                    learning and growth, empowering our team to push the boundaries of what&apos;s
                    possible. By nurturing a supportive and inclusive atmosphere, we ensure that
                    every team member can contribute their unique perspective and thrive in their
                    roles.
                </p>
                <motion.ul
                    className="self-center grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 w-full md:w-3/4 text-center mt-2"
                    variants={StaggeredFadeIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={revealViewport}
                >
                    {culture.map(({ title, description }) => (
                        <motion.li key={title} className="flex flex-col" variants={SlideUp}>
                            <h3 className="font-montserrat text-lg">{title}</h3>
                            <p className="text-sm lg:text-base text-dark-grey">{description}</p>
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
                aria-label="Join our team"
            >
                <motion.h2
                    variants={FadeIn}
                    className="px-6 text-center font-montserrat text-white text-3xl md:text-4xl lg:text-5xl font-light leading-tight"
                >
                    Be part of a <br /> winning team
                </motion.h2>
                <motion.div variants={SlideUp}>
                    <a
                        href="#open-positions"
                        onClick={scrollToPositions}
                        className="inline-block font-source-sans font-semibold uppercase tracking-wider text-sm text-white bg-espacio-red border-2 border-espacio-red rounded-md px-6 py-3 hover:bg-white hover:text-espacio-red transition-colors duration-200"
                    >
                        See Open Positions
                    </a>
                </motion.div>
            </motion.section>

            {/* Benefits */}
            <section className={`flex flex-col gap-6 lg:gap-8 py-12 lg:py-20 ${pagePadding}`}>
                <h2 className={headingClass}>Benefits</h2>
                <div className={`flex flex-col gap-4 ${introClass}`}>
                    <p>
                        We prioritize the well-being of our employees by offering a comprehensive
                        range of benefits as a testament to our appreciation for their hard work and
                        dedication. We firmly believe that fostering a nurturing and healthy
                        environment not only enhances productivity but also helps us attract and
                        retain top talents.
                    </p>
                    <p>
                        In recognition of our employees&apos; contributions, we celebrate every
                        milestone of the company by{" "}
                        <strong className="font-semibold uppercase text-espacio-black">
                            giving back
                        </strong>{" "}
                        to our team.
                    </p>
                </div>
                <motion.ul
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mt-2"
                    variants={StaggeredFadeIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={revealViewport}
                >
                    {benefits.map(({ title, details }) => (
                        <motion.li
                            key={title}
                            variants={SlideUp}
                            className="flex flex-col gap-3 rounded-xl bg-iced-green p-6"
                        >
                            <h3 className="font-montserrat text-lg leading-snug">{title}</h3>
                            {details && (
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
                    Open Positions
                </h2>
                {jobs.length > 0 ? (
                    <ul className="flex flex-col divide-y divide-slate-200 border-y border-slate-200">
                        {jobs.map(({ _id, title, department, url }) => {
                            const board = boardName(url);

                            return (
                                <li key={_id}>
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
                        There are no open positions right now, but you can still send your CV to{" "}
                        <a
                            href="mailto:info@espaciodiseno.com.ph"
                            className="text-espacio-red underline underline-offset-4"
                        >
                            info@espaciodiseno.com.ph
                        </a>
                        .
                    </p>
                )}
            </section>
        </main>
    );
};

export default CareersView;
