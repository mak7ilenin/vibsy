import SwipeRecommendationActions from "./SwipeRecommendationActions";
import SwipeRecommendationCardSkeleton from "./SwipeRecommendationCardSkeleton";

export default function SwipeRecommendationLoader() {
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
