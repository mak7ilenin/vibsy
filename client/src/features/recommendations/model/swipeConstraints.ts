import type { Variants } from "framer-motion";
import type { SwipeDirection } from "./types";

export const SWIPE_DISTANCE_THRESHOLD = 110;
export const SWIPE_VELOCITY_THRESHOLD = 650;

export const swipeCardVariants = {
    initial: {
        scale: 0.96,
        opacity: 0,
        y: 20,
    },
    animate: {
        scale: 1,
        opacity: 1,
        x: 0,
        y: 0,
    },
    exit: (direction: SwipeDirection) => ({
        x: direction === "right" ? 460 : -460,
        y: -80,
        rotate: direction === "right" ? 22 : -22,
        opacity: 0,
        scale: 0.96,
        transition: {
            duration: 0.28,
            ease: "easeOut" as const,
        },
    }),
} satisfies Variants;