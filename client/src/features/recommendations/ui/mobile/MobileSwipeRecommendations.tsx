import type { RecommendationPreviewData } from '@/features/recommendations/model/types';
import SwipeRecommendations from './SwipeRecommendations';

type MobileSwipeRecommendationsProps = {
    recommendations: RecommendationPreviewData[];
    isLoading: boolean;
}

export default function MobileSwipeRecommendations({
    recommendations,
    isLoading
}: MobileSwipeRecommendationsProps) {
    return (
        <div className="lg:hidden h-full w-full min-h-0 overflow-hidden">
            <SwipeRecommendations
                recommendations={recommendations}
                isLoading={isLoading}
            />
        </div>
    );
}
