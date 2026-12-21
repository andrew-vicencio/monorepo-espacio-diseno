import { easeIn, easeOut, type UseInViewOptions, Variants } from "framer-motion";

// People scroll faster by touch, so reveals there start sooner and finish quicker.
export const onTouch =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse), (max-width: 767px)").matches;

const fadeDuration = onTouch ? 0.3 : 0.8;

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
            staggerChildren: onTouch ? 0.05 : 0.3,
            duration: onTouch ? 0.1 : 0.2,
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
            duration: fadeDuration,
            ease: easeOut,
        },
    },
};

// Snappy movement with a slower, gentler fade.
export const slideTransition = {
    duration: onTouch ? 0.3 : 0.35,
    ease: easeOut,
    opacity: { duration: fadeDuration, ease: easeOut },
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
    visible: { transition: { staggerChildren: onTouch ? 0.05 : 0.1 } },
};

// Scroll trigger: starts once a section is this far up the screen, or just before it appears on touch.
export const revealFrom = (percent: number): UseInViewOptions => ({
    once: true,
    margin: `0px 0px ${onTouch ? 10 : -percent}% 0px`,
});

// Default scroll trigger for reveal sections.
export const revealViewport = revealFrom(25);
