import { useState } from "react";
import {
    motion,
    AnimatePresence,
    useMotionValue,
    useTransform,
    type PanInfo,
    type Variants,
} from "framer-motion";
import type { RecommendationPreviewData } from "@/features/recommendations/model/types";

import SwipeRecommendationCard from "./SwipeRecommendationCard";
import SwipeRecommendationActions from "./SwipeRecommendationActions";
import SwipeRecommendationCardSkeleton from "./SwipeRecommendationCardSkeleton";

type SwipeRecommendationsProps = {
    recommendations: RecommendationPreviewData[];
    isLoading: boolean;
};

type SwipeDirection = "left" | "right";

const SWIPE_DISTANCE_THRESHOLD = 110;
const SWIPE_VELOCITY_THRESHOLD = 650;

const cardVariants = {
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

export default function SwipeRecommendations({
    recommendations,
    isLoading
}: SwipeRecommendationsProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [exitDirection, setExitDirection] = useState<SwipeDirection | null>(null);
    const [isLeaving, setIsLeaving] = useState(false);

    const currentRecommendation = recommendations[currentIndex];

    const x = useMotionValue(0);
    const rotate = useTransform(x, [-220, 0, 220], [-18, 0, 18]);

    const goNext = () => {
        x.set(0);
        setCurrentIndex((index) => index + 1);
        setExitDirection(null);
        setIsLeaving(false);
    };

    const swipeAway = (direction: SwipeDirection) => {
        if (!currentRecommendation || isLeaving) return;

        setExitDirection(direction);
        setIsLeaving(true);

        if (direction === "right") {
            console.log("liked");
        } else {
            console.log("disliked");
        }
    };

    const handleLike = () => {
        swipeAway("right");
        console.log('liked');
    };

    const handleDislike = () => {
        swipeAway("left");
        console.log('disliked');
    };

    const handleDragEnd = (
        _event: MouseEvent | TouchEvent | PointerEvent,
        info: PanInfo
    ) => {
        const draggedFarEnough = Math.abs(info.offset.x) > SWIPE_DISTANCE_THRESHOLD;
        const draggedFastEnough = Math.abs(info.velocity.x) > SWIPE_VELOCITY_THRESHOLD;

        if (!draggedFarEnough && !draggedFastEnough) {
            return;
        }

        swipeAway(info.offset.x > 0 ? "right" : "left");
    };

    if (!currentRecommendation) {
        return (
            <div className="flex h-full min-h-0 items-center justify-center px-6 text-center">
                <div>
                    <h2 className="font-heading text-2xl font-semibold">
                        No more recommendations
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                        Check back later for more people.
                    </p>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="flex h-full min-h-0 flex-col items-center justify-center gap-3 overflow-hidden p-4 sm:gap-4 sm:py-4">
                <div className="flex min-h-0 w-full max-w-95 flex-1 items-center justify-center overflow-visible">
                    <SwipeRecommendationCardSkeleton />
                </div>

                <SwipeRecommendationActions disabled />
            </div>
        );
    }

    return (
        <div className="flex h-full min-h-0 flex-col items-center justify-center gap-3 overflow-hidden p-4 sm:gap-4 sm:py-4">
            <div className="flex min-h-0 w-full max-w-95 flex-1 items-center justify-center overflow-visible">
                <AnimatePresence
                    mode="wait"
                    custom={exitDirection ?? "right"}
                    onExitComplete={goNext}
                >
                    {!isLeaving && (
                        <motion.div
                            key={currentRecommendation.id}
                            custom={exitDirection ?? "right"}
                            variants={cardVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            drag
                            dragMomentum={false}
                            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                            dragElastic={0.75}
                            onDragEnd={handleDragEnd}
                            transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 24,
                            }}
                            className="h-full min-h-0 w-full cursor-grab active:cursor-grabbing"
                            style={{
                                x,
                                rotate,
                                touchAction: "none",
                            }}
                        >
                            <SwipeRecommendationCard recommendation={currentRecommendation} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <SwipeRecommendationActions
                onDislike={handleDislike}
                onLike={handleLike}
            />
        </div>
    );
}
