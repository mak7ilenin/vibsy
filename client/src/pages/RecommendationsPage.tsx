import { useState, useMemo, useEffect } from "react";

import { mockRecommendations } from "@/features/recommendations/api/seed";

import FittedPageLayout from "@/shared/ui/layouts/FittedPageLayout";
import DesktopRecommendations from "@/features/recommendations/ui/desktop/DesktopRecommendations";
import MobileSwipeRecommendations from "@/features/recommendations/ui/mobile/MobileSwipeRecommendations";

export default function RecommendationsPage() {
    const [isLoading, setIsLoading] = useState(true);

    const mockData = useMemo(() =>
        [...mockRecommendations].sort(
            (a, b) => b.matchPercentage - a.matchPercentage
        ), []
    );

    // Fake loading
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setIsLoading(false);
        }, 400);

        return () => clearTimeout(timeoutId);
    }, []);

    if (!mockData) return;

    return (
        <FittedPageLayout>
            <DesktopRecommendations
                recommendations={mockData}
                isLoading={isLoading}
            />

            <MobileSwipeRecommendations
                recommendations={mockData}
                isLoading={isLoading}
            />
        </FittedPageLayout>
    );
}