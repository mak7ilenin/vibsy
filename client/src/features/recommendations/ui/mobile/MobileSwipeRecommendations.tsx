import { useState } from "react";

import type { RecommendationPreviewData, SwipeDirection } from "@/features/recommendations/model/types";

import SwipeRecommendations from "./SwipeRecommendations";
import SwipeRecommendationActions from "./SwipeRecommendationActions";
import SwipeRecommendationCardSkeleton from "./SwipeRecommendationCardSkeleton";

type MobileSwipeRecommendationsProps = {
    recommendations: RecommendationPreviewData[];
    isLoading: boolean;
    onOpenProfile: (id: RecommendationPreviewData['id']) => void;
    onSendConnectionRequest: (id: RecommendationPreviewData["id"]) => Promise<boolean>;
    onDismissRecommendation: (id: RecommendationPreviewData["id"]) => Promise<boolean>;
    isSendingConnectionRequest?: boolean;
    isDismissingRecommendation?: boolean;
};

export default function MobileSwipeRecommendations({
    recommendations,
    isLoading,
    onOpenProfile,
    onSendConnectionRequest,
    onDismissRecommendation,
    isSendingConnectionRequest,
    isDismissingRecommendation,
}: MobileSwipeRecommendationsProps) {
    const [swipeDirection, setSwipeDirection] = useState<SwipeDirection | null>(null);

    const currentRecommendation = recommendations[0];
    const isActionPending =
        isSendingConnectionRequest || isDismissingRecommendation;

    const handleSwipe = async (direction: SwipeDirection) => {
        if (!currentRecommendation || isActionPending) return;

        const didSucceed =
            direction === "right"
                ? await onSendConnectionRequest(currentRecommendation.id)
                : await onDismissRecommendation(currentRecommendation.id);

        if (didSucceed) setSwipeDirection(direction);
    };

    const handleSwipeComplete = () => {
        setSwipeDirection(null);
    };

    if (isLoading) {
        return (
            <div className="lg:hidden h-full w-full min-h-0 overflow-hidden">
                <div className="flex h-full min-h-0 flex-col items-center justify-center gap-3 overflow-hidden p-4 sm:gap-4 sm:py-4">
                    <div className="flex min-h-0 w-full max-w-95 flex-1 items-center justify-center overflow-visible">
                        <SwipeRecommendationCardSkeleton />
                    </div>

                    <SwipeRecommendationActions disabled />
                </div>
            </div>
        );
    }

    if (!currentRecommendation) {
        return (
            <div className="lg:hidden h-full w-full min-h-0 overflow-hidden">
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
            </div>
        );
    }

    return (
        <div className="lg:hidden h-full w-full min-h-0 overflow-hidden">
            <div className="flex h-full min-h-0 flex-col items-center justify-center gap-3 overflow-hidden p-4 sm:gap-4 sm:py-4">
                <div className="flex min-h-0 w-full max-w-95 flex-1 items-center justify-center overflow-visible">
                    <SwipeRecommendations
                        recommendation={currentRecommendation}
                        swipeDirection={swipeDirection}
                        onSwipe={handleSwipe}
                        onSwipeComplete={handleSwipeComplete}
                        onOpenProfile={() => onOpenProfile(currentRecommendation.id)}
                    />
                </div>

                <SwipeRecommendationActions
                    onDislike={() => handleSwipe("left")}
                    onLike={() => handleSwipe("right")}
                    disabled={isActionPending}
                />
            </div>
        </div>
    );
}
