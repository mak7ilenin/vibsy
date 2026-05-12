import {
    motion,
    AnimatePresence,
    useMotionValue,
    useTransform,
    type PanInfo,
} from "framer-motion";

import type {
    RecommendationPreviewData,
    SwipeDirection,
} from "@/features/recommendations/model/types";

import {
    SWIPE_DISTANCE_THRESHOLD,
    SWIPE_VELOCITY_THRESHOLD,
    swipeCardVariants,
} from "@/features/recommendations/model/swipeConstraints";

import SwipeRecommendationCard from "./SwipeRecommendationCard";

type SwipeRecommendationsProps = {
    recommendation: RecommendationPreviewData;
    swipeDirection: SwipeDirection | null;
    onSwipe: (direction: SwipeDirection) => void;
    onSwipeComplete: () => void;
    onOpenProfile: () => void;
};

export default function SwipeRecommendations({
    recommendation,
    swipeDirection,
    onSwipe,
    onSwipeComplete,
    onOpenProfile,
}: SwipeRecommendationsProps) {
    const isLeaving = swipeDirection !== null;

    const x = useMotionValue(0);
    const rotate = useTransform(x, [-220, 0, 220], [-18, 0, 18]);

    const handleExitComplete = () => {
        x.set(0);
        onSwipeComplete();
    };

    const handleDragEnd = (
        _event: MouseEvent | TouchEvent | PointerEvent,
        info: PanInfo
    ) => {
        if (isLeaving) return;

        const draggedFarEnough = Math.abs(info.offset.x) > SWIPE_DISTANCE_THRESHOLD;
        const draggedFastEnough = Math.abs(info.velocity.x) > SWIPE_VELOCITY_THRESHOLD;

        if (!draggedFarEnough && !draggedFastEnough) return;

        onSwipe(info.offset.x > 0 ? "right" : "left");
    };

    return (
        <AnimatePresence
            mode="wait"
            custom={swipeDirection ?? "right"}
            onExitComplete={handleExitComplete}
        >
            {!isLeaving && (
                <motion.div
                    key={recommendation.id}
                    custom={swipeDirection ?? "right"}
                    variants={swipeCardVariants}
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
                    <SwipeRecommendationCard
                        recommendation={recommendation}
                        onOpenProfile={onOpenProfile}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}