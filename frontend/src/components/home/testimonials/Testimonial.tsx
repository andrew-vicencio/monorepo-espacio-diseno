import React from "react";
import { ITestimonial } from "./TestimonialCarousel";

const Testimonial = ({
    testimonial,
    spread = false,
}: {
    testimonial: ITestimonial;
    spread?: boolean;
}) => {
    const { name, position, organization, photo, photoPosition, quote } = testimonial;

    const initials = name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("");

    return (
        <div
            className={`flex flex-col md:flex-row gap-4 md:gap-10 px-12 xl:px-24 2xl:px-36 ${spread ? "md:justify-evenly" : ""}`}
        >
            {/* Attribution: beside the avatar on mobile, stacked above it from md */}
            <div className="flex md:flex-col items-center gap-3 md:w-36 md:flex-shrink-0 md:text-center">
                {photo ? (
                    <img
                        src={photo}
                        alt=""
                        loading="lazy"
                        className="md:order-last flex-shrink-0 w-12 h-12 md:w-20 md:h-20 rounded-full object-cover"
                        style={{ objectPosition: photoPosition }}
                    />
                ) : (
                    <div
                        className="md:order-last flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-espacio-green flex items-center justify-center text-white font-montserrat font-semibold text-sm md:text-base uppercase"
                        aria-hidden="true"
                    >
                        {initials}
                    </div>
                )}
                <div>
                    <p className="font-montserrat font-medium text-espacio-black text-sm md:text-base">
                        {name}
                    </p>
                    <p className="font-source-sans text-dark-grey text-xs md:text-sm font-light">
                        {position}
                        {organization && (
                            <>
                                , <span className="font-medium">{organization}</span>
                            </>
                        )}
                    </p>
                </div>
            </div>

            <div className={`flex flex-col gap-3 ${spread ? "md:w-full md:max-w-4xl" : ""}`}>
                {quote.map((paragraph, i) => (
                    <p
                        key={i}
                        className="font-source-sans text-dark-grey text-sm md:text-base leading-6 font-light"
                    >
                        {paragraph}
                    </p>
                ))}
            </div>
        </div>
    );
};

export default Testimonial;
