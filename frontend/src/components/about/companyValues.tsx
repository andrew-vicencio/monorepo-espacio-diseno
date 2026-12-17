"use client";

import React from "react";
import { motion } from "framer-motion";
import { revealViewport, SlideUp, StaggeredFadeIn } from "@/components/animations/animations";

const values = [
    {
        title: "Integrity & Transparency",
        description: "We uphold ethical practices in everything that we do.",
    },
    {
        title: "Creativity & Innovation",
        description:
            "We apply our expertise and strategic thinking in providing original ideas & creative designs.",
    },
    {
        title: "Reliability & Trustworthiness",
        description: "We consistently deliver our commitments, and meet deadlines on time.",
    },
    {
        title: "Teamwork",
        description: "We collaborate in unity & harmony towards a happy working environment.",
    },
    {
        title: "We Care",
        description:
            "We care for our company, our customers, our employees, the environment and our communities.",
    },
];

const CompanyValues = () => (
    <div className="flex flex-col gap-8 lg:gap-10">
        <h2 className="font-montserrat text-3xl lg:text-4xl font-semibold">Our Company Values</h2>
        <motion.ul
            className="self-center grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 w-full md:w-3/4 text-center"
            variants={StaggeredFadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
        >
            {values.map(({ title, description }, i) => (
                // The last value sits alone, centred under the others.
                <motion.li
                    key={title}
                    className={`flex flex-col ${i === values.length - 1 ? "col-span-full" : ""}`}
                    variants={SlideUp}
                >
                    <h3 className="font-montserrat text-lg">{title}</h3>
                    <p className="text-sm lg:text-base text-dark-grey">{description}</p>
                </motion.li>
            ))}
        </motion.ul>
    </div>
);

export default CompanyValues;
