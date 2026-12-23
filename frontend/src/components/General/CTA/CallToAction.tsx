"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
    revealViewport,
    SlideLeft,
    SlideRight,
    slowly,
    Stagger,
} from "@/components/animations/animations";
import type { Consultation } from "@/lib/siteSettings";

import { Description, Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import ContactForm from "../contact-form/index";
import { useContactFormText } from "../contact-form/ContactFormText";

const slowSlideRight = slowly(SlideRight);
const slowSlideLeft = slowly(SlideLeft);

const CallToAction = ({ consultation }: { consultation: Consultation }) => {
    const { eyebrow, heading, text, buttonLabel, image, formTitle, formText } = consultation;
    const { thankYouHeading, thankYouText } = useContactFormText();
    const [open, setIsOpen] = useState(false);

    const confirmSent = () => {
        setIsOpen(false);
        toast.success(thankYouHeading, { description: thankYouText });
    };

    return (
        <>
            <motion.section
                className="bg-cta py-16 px-6 md:py-20 md:px-12 xl:px-24 2xl:px-36 lg:py-20"
                aria-label="Book a consultation"
                initial="hidden"
                whileInView="visible"
                viewport={revealViewport}
                variants={Stagger}
            >
                <div className="flex flex-col lg:flex-row text-slate-50 gap-10 lg:gap-16 items-center">
                    <motion.div
                        variants={slowSlideRight}
                        className="w-full lg:w-2/5 flex flex-col gap-6"
                    >
                        <div>
                            {eyebrow && (
                                <p className="font-source-sans uppercase tracking-[0.2em] text-sm font-semibold text-white mb-3">
                                    {eyebrow}
                                </p>
                            )}
                            <h2 className="font-montserrat font-light leading-tight text-4xl xl:text-5xl">
                                {heading}
                            </h2>
                        </div>
                        {text && (
                            <p className="font-source-sans text-white leading-relaxed text-lg">
                                {text}
                            </p>
                        )}
                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                            <button
                                className="font-source-sans font-semibold uppercase tracking-wider text-sm text-cta bg-white rounded-md px-7 py-4 border-2 border-white hover:bg-transparent hover:text-white transition-colors duration-200"
                                onClick={() => setIsOpen(true)}
                            >
                                {buttonLabel}
                            </button>
                        </div>
                    </motion.div>
                    <motion.div
                        variants={slowSlideLeft}
                        className="flex-1 max-h-[40vh] w-full rounded-tl-xl rounded-tr-[90px] rounded-br-xl rounded-bl-[90px] overflow-hidden shadow-2xl border-2 border-white/20"
                    >
                        <img
                            src={image.src}
                            alt={image.alt}
                            className="w-full max-h-[40vh] object-cover object-[50%_80%]"
                            style={{ objectPosition: image.position }}
                            loading="lazy"
                        />
                    </motion.div>
                </div>
            </motion.section>

            <Dialog open={open} onClose={() => setIsOpen(false)} className="relative z-50">
                {/* Full screen on phones; from tablets up, a card that scrolls inside itself on short screens. */}
                <div className="fixed inset-0 flex md:items-center md:justify-center md:p-6 bg-black/60 backdrop-blur-sm">
                    <DialogPanel className="w-full h-full overflow-y-auto overscroll-contain space-y-6 bg-espacio-red dark:bg-card dark:bg-[linear-gradient(rgb(var(--espacio-red)),rgb(var(--espacio-red)))] dark:bg-[length:100%_4px] dark:bg-no-repeat dark:border-x dark:border-b dark:border-line p-6 pt-8 text-white shadow-2xl md:h-auto md:max-h-full md:max-w-2xl md:p-12 md:rounded-2xl">
                        <div className="flex justify-between items-start">
                            <div>
                                <DialogTitle className="font-montserrat font-bold text-2xl md:text-4xl uppercase">
                                    {formTitle}
                                </DialogTitle>
                                {formText && (
                                    <Description className="mt-2 font-source-sans text-white text-sm md:text-base">
                                        {formText}
                                    </Description>
                                )}
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-white text-2xl ml-4 flex-shrink-0"
                                aria-label="Close dialog"
                            >
                                ×
                            </button>
                        </div>
                        <ContactForm secondary onSent={confirmSent} />
                    </DialogPanel>
                </div>
            </Dialog>
        </>
    );
};

export default CallToAction;
