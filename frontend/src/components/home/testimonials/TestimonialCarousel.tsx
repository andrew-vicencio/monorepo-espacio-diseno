"use client";

import React, { useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { revealViewport, SlideUp, Stagger } from "@/components/animations/animations";
import PauseButton from "@/components/General/PauseButton";
import Testimonial from "./Testimonial";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/a11y";
import "swiper/css/navigation";

export interface ITestimonial {
    name: string;
    position: string;
    organization?: string;
    // Shown in place of the initials when given.
    photo?: string;
    photoPosition?: string;
    quote: string[];
}

type TestimonialCarouselProps = {
    quotes: ITestimonial[];
    title: string;
    // Small label above the title.
    eyebrow?: string;
    // Spaces the attribution and a fixed-width quote evenly across the page.
    spread?: boolean;
};

const TestimonialCarousel = ({
    quotes,
    title,
    eyebrow,
    spread = false,
}: TestimonialCarouselProps) => {
    const headingId = useId();
    const reducedMotion = useReducedMotion();

    const swiper = useRef<SwiperInstance | null>(null);
    const [playing, setPlaying] = useState(true);

    const togglePlaying = () => {
        if (playing) swiper.current?.autoplay.stop();
        else swiper.current?.autoplay.start();
    };

    return (
        <motion.section
            className="w-full bg-iced-green py-10 lg:py-12"
            aria-labelledby={headingId}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            variants={Stagger}
        >
            <motion.div
                variants={SlideUp}
                className="flex items-end justify-between gap-4 px-6 md:px-12 xl:px-24 2xl:px-36 mb-10"
            >
                <div>
                    {eyebrow && (
                        <p className="font-source-sans text-espacio-red uppercase tracking-[0.2em] text-sm font-semibold mb-2">
                            {eyebrow}
                        </p>
                    )}
                    <h2
                        id={headingId}
                        className="font-montserrat font-light text-3xl md:text-4xl tracking-wide"
                    >
                        {title}
                    </h2>
                </div>
                {quotes.length > 1 && (
                    <PauseButton
                        paused={!playing}
                        onToggle={togglePlaying}
                        label="testimonials"
                        className="w-10 h-10 border border-line-strong"
                    />
                )}
            </motion.div>
            <motion.div variants={SlideUp}>
                <Swiper
                    modules={[A11y, Autoplay, Navigation]}
                    slidesPerView={1}
                    autoplay={
                        !reducedMotion && {
                            delay: 6000,
                            disableOnInteraction: true,
                            pauseOnMouseEnter: true,
                        }
                    }
                    onSwiper={(instance) => {
                        swiper.current = instance;
                    }}
                    onAutoplayStart={() => setPlaying(true)}
                    onAutoplayStop={() => setPlaying(false)}
                    navigation
                    className="testimonial-swiper"
                >
                    {quotes.map((quote, i) => (
                        <SwiperSlide key={i}>
                            <Testimonial testimonial={quote} spread={spread} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </motion.div>
        </motion.section>
    );
};

export default TestimonialCarousel;
