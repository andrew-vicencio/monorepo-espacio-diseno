import * as React from "react";
import Link from "next/link";
import type { ResolvedImage } from "@/lib/sanityImage";

interface LongRoundedCardProps {
    title: string;
    image?: ResolvedImage | null;
    href: string;
}

// The title's link stretches over the whole card, so the link's name is just the title.
const LongRoundedCard = ({ title, image, href }: LongRoundedCardProps) => (
    <div className="relative isolate flex h-56 md:h-[60vh] flex-col justify-end rounded-xl overflow-hidden shadow-lg bg-dark-grey dark:bg-card group has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-espacio-red has-[:focus-visible]:ring-offset-2">
        {image && (
            <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="absolute inset-0 -z-10 h-full w-full object-cover"
                style={{ objectPosition: image.position }}
            />
        )}
        {/* Dark enough behind the title for 4.5:1 contrast over any photo. */}
        <div
            className="absolute inset-0 -z-10 transition-opacity duration-300 group-hover:opacity-90"
            style={{
                background:
                    "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0) 75%)",
            }}
        />
        <div className="p-4 md:p-6 md:pb-8">
            <h3 className="font-montserrat text-base md:text-xl text-white font-medium leading-snug">
                <Link href={href} className="outline-none after:absolute after:inset-0">
                    {title}
                </Link>
            </h3>
        </div>
    </div>
);

export default LongRoundedCard;
