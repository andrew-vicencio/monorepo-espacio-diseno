"use client";

import React from "react";
import { motion } from "framer-motion";
// 3D render gallery. Source images live in `public/3d-render/`.
const renderImages: string[] = [
    "/3d-render/4.jpeg",
    "/3d-render/5.png",
    "/3d-render/6.png",
    "/3d-render/7.png",
    "/3d-render/8.JPG",
    "/3d-render/9.png",
    "/3d-render/10 - Copy.png",
    "/3d-render/11.jpeg",
    "/3d-render/12.jpeg",
    "/3d-render/14.jpg",
    "/3d-render/15.1.jpg",
    "/3d-render/16.JPG",
    "/3d-render/17.JPG",
    "/3d-render/18.jpeg",
    "/3d-render/19.jpg",
    "/3d-render/20.png",
    "/3d-render/21.png",
    "/3d-render/22.JPG",
    "/3d-render/23.JPG",
    "/3d-render/24.jpg",
    "/3d-render/25.png",
    "/3d-render/26.png",
];

// Delay by vertical position so the masonry reveals in rows, not column by column.
const ROW_DELAY = 0.12; // seconds

const itemVariant = {
    hidden: { opacity: 0, y: 24 },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay, duration: 0.5, ease: "easeOut" as const },
    }),
};

const RenderSection = () => {
    const containerRef = React.useRef<HTMLDivElement>(null);

    const [delays, setDelays] = React.useState<number[]>([]);
    const [revealed, setRevealed] = React.useState(false);

    // Measure on entering view, once the images are laid out.
    const reveal = () => {
        const container = containerRef.current;
        if (!container || revealed) return;

        const items = Array.from(container.children) as HTMLElement[];
        const tops = items.map((el) => el.getBoundingClientRect().top);

        const firstTop = Math.min(...tops);
        const rowHeight = items[0]?.offsetWidth || 1;

        setDelays(tops.map((top) => ((top - firstTop) / rowHeight) * ROW_DELAY));
        setRevealed(true);
    };

    return (
        <div className="flex justify-center items-center overflow-hidden max-h-screen">
            <motion.div
                ref={containerRef}
                className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 2xl:columns-6 [mask-image:linear-gradient(rgba(0,0,0,0)_0%,#000_50%,rgba(0,0,0,0)_100%)] xl:[mask-image:linear-gradient(#000_0%,rgba(0,0,0,0)_100%)]"
                onViewportEnter={reveal}
                viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            >
                {renderImages.map((src, i) => (
                    <motion.div
                        key={i}
                        className="mb-4 bg-espacio-red"
                        variants={itemVariant}
                        custom={delays[i] ?? 0}
                        initial="hidden"
                        animate={revealed ? "visible" : "hidden"}
                    >
                        <img
                            src={src}
                            alt={`Espacio Diseño 3D interior design render ${i + 1}`}
                            className="opacity-95"
                        />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default RenderSection;
