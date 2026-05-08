import { useState } from 'react';
import type { RecommendationPreviewData } from '@/features/recommendations/model/types';

import RecommendationList from './RecommendationList';
import RecommendationPreview from './RecommendationPreview';

type DesktopRecommendationsProps = {
    recommendations: RecommendationPreviewData[];
    isLoading: boolean;
    onOpenProfile: (id: RecommendationPreviewData['id']) => void;
}

export default function DesktopRecommendations({
    recommendations,
    isLoading,
    onOpenProfile
}: DesktopRecommendationsProps) {
    const [selectedRecommendationId, setSelectedRecommendationId] =
        useState<RecommendationPreviewData["id"] | null>(
            recommendations[0]?.id ?? null
        );

    const selectedRecommendation =
        recommendations.find((rec) => rec.id === selectedRecommendationId) ??
        recommendations[0] ??
        null;

    return (
        <div
            className="
                hidden lg:grid
                h-130 w-full max-w-6xl
                grid-cols-[minmax(17rem,22.5rem)_minmax(0,1fr)]
                gap-4 xl:gap-6
            "
        >
            <RecommendationList
                selectedRecommendationId={selectedRecommendationId}
                onSelect={setSelectedRecommendationId}
                isLoading={isLoading}
                data={recommendations}
            />
            <RecommendationPreview
                recommendation={selectedRecommendation}
                isLoading={isLoading}
                onOpenProfile={() => {
                    if (!selectedRecommendation) return;
                    onOpenProfile(selectedRecommendation.id);
                }}
            />
        </div>
    );
}
