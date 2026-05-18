import { useState, useMemo, useEffect } from "react";

import { mockRecommendations } from "@/features/recommendations/api/seed";
import type { RecommendationPreviewData } from "@/features/recommendations/model/types";

import FittedPageLayout from "@/shared/ui/layouts/FittedPageLayout";
import DesktopRecommendations from "@/features/recommendations/ui/desktop/DesktopRecommendations";
import MobileSwipeRecommendations from "@/features/recommendations/ui/mobile/MobileSwipeRecommendations";
import ProfilePreviewDialog from "@/features/profile-preview/ui/ProfilePreviewDialog";

export default function RecommendationsPage() {
    const [selectedProfileId, setSelectedProfileId] =
        useState<RecommendationPreviewData["id"] | null>(null);

    const [isOpenDialog, setIsOpenDialog] = useState(false);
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

    const handleOpenProfile = (id: RecommendationPreviewData['id']) => {
        setSelectedProfileId(id);
        setIsOpenDialog(true);
    }

    const selectedProfile = mockData.find(
        (recommendation) => recommendation.id === selectedProfileId
    );

    if (mockData.length === 0) return; /* TODO: add empty placeholder with refresh button */

    return (
        <>
            <ProfilePreviewDialog
                isOpen={isOpenDialog}
                onOpenChange={setIsOpenDialog}
                profileId={selectedProfileId}
                context={{
                    matchPercentage: selectedProfile?.matchPercentage,
                }}
                reasons={selectedProfile?.reasons}
                mode="recommendation"
            />

            <FittedPageLayout>
                <DesktopRecommendations
                    recommendations={mockData}
                    isLoading={isLoading}
                    onOpenProfile={handleOpenProfile}
                />

                <MobileSwipeRecommendations
                    recommendations={mockData}
                    isLoading={isLoading}
                    onOpenProfile={handleOpenProfile}
                />
            </FittedPageLayout>
        </>
    );
}
