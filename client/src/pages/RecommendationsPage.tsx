import { useState, useMemo, useEffect } from "react";

import { mockRecommendations } from "@/features/recommendations/api/seed";
import type { RecommendationPreviewData } from "@/features/recommendations/model/types";

import RecommendationList from "@/features/recommendations/ui/RecommendationList";
import RecommendationPreview from "@/features/recommendations/ui/RecommendationPreview";

export default function RecommendationsPage() {
    const [isLoading, setIsLoading] = useState(true);

    const mockData = useMemo(
        () =>
            [...mockRecommendations].sort(
                (a, b) => b.matchPercentage - a.matchPercentage
            ),
        []
    );

    const [selectedRecommendationId, setSelectedRecommendationId] =
        useState<RecommendationPreviewData["id"] | null>(
            mockData[0]?.id ?? null
        );

    // Fake loading
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setIsLoading(false);
        }, 800);

        return () => clearTimeout(timeoutId);
    }, []);

    const selectedRecommendation = mockData
        .find((rec) => rec.id === selectedRecommendationId) ?? null;

    return (
        <section className="flex flex-1 gap-4">
            <RecommendationList
                selectedRecommendationId={selectedRecommendationId}
                onSelect={setSelectedRecommendationId}
                isLoading={isLoading}
                data={mockData}
            />
            <RecommendationPreview
                recommendation={selectedRecommendation}
                isLoading={isLoading}
            />
        </section>
    );
}