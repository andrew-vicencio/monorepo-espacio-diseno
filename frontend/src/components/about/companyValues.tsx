"use client";

import React from "react";
import { motion } from "framer-motion";
import { revealViewport, SlideUp, StaggeredFadeIn } from "@/components/animations/animations";
import defaults from "@/content/aboutPage.json";
import type { CompanyValue } from "@/lib/aboutPage";

type CompanyValuesProps = { heading?: string; values?: CompanyValue[] };

// Careers passes nothing, so it shows today's values until it moves to Sanity.
const CompanyValues = ({
    heading = defaults.values.title,
    values = defaults.values.items,
}: CompanyValuesProps) => (
    <div className="flex flex-col gap-8 lg:gap-10">
        <h2 className="font-montserrat text-3xl lg:text-4xl font-semibold">{heading}</h2>
        <motion.ul
            className="self-center grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 w-full md:w-3/4 text-center"
            variants={StaggeredFadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
        >
            {values.map(({ title, description }, i) => (
                // With an odd count, the last value sits alone, centred under the others.
                <motion.li
                    key={title}
                    className={`flex flex-col ${values.length % 2 === 1 && i === values.length - 1 ? "col-span-full" : ""}`}
                    variants={SlideUp}
                >
                    <h3 className="font-montserrat text-lg">{title}</h3>
                    {description && (
                        <p className="text-sm lg:text-base text-dark-grey">{description}</p>
                    )}
                </motion.li>
            ))}
        </motion.ul>
    </div>
);

export default CompanyValues;
