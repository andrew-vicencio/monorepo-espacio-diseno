"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/a11y";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./styles.css";

export type Slide = { src: string; alt: string; position?: string };

const ProjectSlideshow = ({ slides }: { slides: Slide[] }) => {
    if (slides.length === 0) return null;

    if (slides.length === 1) {
        return (
            <img
                src={slides[0].src}
                alt={slides[0].alt}
                loading="lazy"
                className="w-full h-full object-cover"
                style={{ objectPosition: slides[0].position }}
            />
        );
    }

    return (
        <Swiper
            modules={[A11y, Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            rewind
            className="project-slideshow h-full"
        >
            {slides.map((slide, i) => (
                <SwiperSlide key={i}>
                    <img
                        src={slide.src}
                        alt={slide.alt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                        style={{ objectPosition: slide.position }}
                    />
                </SwiperSlide>
            ))}
        </Swiper>
    );
};

export default ProjectSlideshow;
