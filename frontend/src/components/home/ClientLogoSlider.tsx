import React, { useRef, useState } from "react";
import clsx from "clsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

type ClientLogoSliderProps = {
    items: { img: string; name: string }[];
    className?: string;
};

const arrowClass =
    "flex flex-shrink-0 w-11 h-11 items-center justify-center text-2xl text-espacio-red transition-opacity aria-disabled:opacity-30 aria-disabled:cursor-default";

// Two rows of logos, moved only by the arrows or a swipe.
const ClientLogoSlider = ({ items, className }: ClientLogoSliderProps) => {
    const swiper = useRef<SwiperInstance | null>(null);
    const [atStart, setAtStart] = useState(true);
    const [atEnd, setAtEnd] = useState(false);

    const updateEnds = (instance: SwiperInstance) => {
        setAtStart(instance.isBeginning);
        setAtEnd(instance.isEnd);
    };

    // Two logos per slide make the two rows.
    const columns = Array.from({ length: Math.ceil(items.length / 2) }, (_, i) =>
        items.slice(i * 2, i * 2 + 2),
    );

    const allVisible = atStart && atEnd;

    return (
        <div className={clsx("items-center", className)}>
            <button
                type="button"
                className={clsx(arrowClass, allVisible && "invisible")}
                aria-label="Previous client logos"
                aria-disabled={atStart}
                onClick={() => swiper.current?.slidePrev()}
            >
                <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <Swiper
                className="min-w-0 flex-1"
                slidesPerView={2}
                slidesPerGroup={2}
                breakpoints={{
                    768: { slidesPerView: 3, slidesPerGroup: 3 },
                    1024: { slidesPerView: 4, slidesPerGroup: 4 },
                }}
                onSwiper={(instance) => {
                    swiper.current = instance;
                    updateEnds(instance);
                }}
                onSlideChange={updateEnds}
                onToEdge={updateEnds}
                onFromEdge={updateEnds}
                onBreakpoint={updateEnds}
            >
                {columns.map((column, i) => (
                    <SwiperSlide key={i}>
                        <div className="flex flex-col gap-10 px-3 md:px-6">
                            {column.map(({ img, name }) => (
                                <div key={name} className="flex h-10 md:h-12 justify-center">
                                    {img && (
                                        <img
                                            src={img}
                                            alt={name}
                                            loading="lazy"
                                            className="h-full max-w-full object-contain grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            <button
                type="button"
                className={clsx(arrowClass, allVisible && "invisible")}
                aria-label="Next client logos"
                aria-disabled={atEnd}
                onClick={() => swiper.current?.slideNext()}
            >
                <FontAwesomeIcon icon={faChevronRight} />
            </button>
        </div>
    );
};

export default ClientLogoSlider;
