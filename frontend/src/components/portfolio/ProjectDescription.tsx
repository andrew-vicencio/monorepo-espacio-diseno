"use client";

import React, { useEffect, useRef, useState } from "react";

// Capped below lg with a toggle; always shown in full from lg up.
const ProjectDescription = ({ paragraphs }: { paragraphs: string[] }) => {
    const textRef = useRef<HTMLDivElement>(null);
    const [expanded, setExpanded] = useState(false);
    const [overflows, setOverflows] = useState(false);

    useEffect(() => {
        const text = textRef.current;
        if (!text || expanded) return;

        const observer = new ResizeObserver(() =>
            setOverflows(text.scrollHeight > text.clientHeight + 1),
        );
        observer.observe(text);

        return () => observer.disconnect();
    }, [expanded]);

    return (
        <div className="flex flex-col items-start gap-3">
            <div
                ref={textRef}
                className={`relative overflow-hidden font-source-sans text-dark-grey leading-7 tracking-wide flex flex-col gap-4 ${expanded ? "" : "max-h-64 lg:max-h-none"}`}
            >
                {paragraphs.map((text, i) => (
                    <p key={i}>{text}</p>
                ))}
                {overflows && !expanded && (
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent lg:hidden" />
                )}
            </div>
            {overflows && (
                <button
                    className="lg:hidden font-source-sans text-sm font-semibold uppercase tracking-wider text-espacio-red"
                    aria-expanded={expanded}
                    onClick={() => setExpanded((value) => !value)}
                >
                    {expanded ? "Show less" : "Read more"}
                </button>
            )}
        </div>
    );
};

export default ProjectDescription;
