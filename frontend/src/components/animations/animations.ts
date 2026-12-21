import { easeIn, easeOut, type UseInViewOptions, Variants } from "framer-motion";

export const StaggeredFadeIn: Variants = {
    hidden: {
        opacity: 0,
        transition: {
            when: "afterChildren",
        },
    },
    visible: {
        opacity: 1,
        transition: {
            when: "beforeChildren",
            staggerChildren: 0.3,
            duration: 0.2,
            ease: easeIn,
        },
    },
};

export const FadeIn: Variants = {
    hidden: {
        opacity: 0,
        transition: {
            when: "afterChildren",
        },
    },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.8,
            ease: easeOut,
        },
    },
};

// Snappy movement with a slower, gentler fade.
export const slideTransition = {
    duration: 0.35,
    ease: easeOut,
    opacity: { duration: 0.8, ease: easeOut },
};

export const SlideUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: slideTransition },
};

export const SlideDown: Variants = {
    hidden: { opacity: 0, y: -40 },
    visible: { opacity: 1, y: 0, transition: slideTransition },
};

export const SlideRight: Variants = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: slideTransition },
};

export const SlideLeft: Variants = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: slideTransition },
};

// CSS rather than Framer Motion, so a banner's text shows before the page's JavaScript loads.
export const bannerEnter =
    "animate-in fade-in slide-in-from-left-10 duration-700 ease-out motion-reduce:animate-none";

export const Stagger: Variants = {
    visible: { transition: { staggerChildren: 0.1 } },
};

// Default scroll trigger for reveal sections.
export const revealViewport = {
    once: true,
    margin: "0px 0px -25% 0px",
} satisfies UseInViewOptions;
