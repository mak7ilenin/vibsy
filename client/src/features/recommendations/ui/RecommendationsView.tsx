import { useEffect, useMemo, useState } from "react";

import ProfilePreviewDialog from "@/features/profile-preview/ui/ProfilePreviewDialog";
import { mockRecommendations } from "@/features/recommendations/api/seed";
import { useRecommendationActions } from "@/features/recommendations/lib/useRecommendationActions";
import type { RecommendationPreviewData } from "@/features/recommendations/model/types";
import { isMockMode } from "@/shared/config/env";
import FittedPageLayout from "@/shared/ui/layouts/FittedPageLayout";

import DesktopRecommendations from "./desktop/DesktopRecommendations";
import MobileSwipeRecommendations from "./mobile/MobileSwipeRecommendations";

export default function RecommendationsView() {
    const [selectedProfileId, setSelectedProfileId] =
        useState<RecommendationPreviewData["id"] | null>(null);
    const [isOpenDialog, setIsOpenDialog] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const {
        hiddenRecommendationIds,
        sendConnectionRequest,
        dismissRecommendation,
        isSendingConnectionRequest,
        isDismissingRecommendation,
    } = useRecommendationActions();

    const recommendations = useMemo(
        () => {
            // TODO: Replace with real recommendations endpoint when backend provides it.
            if (!isMockMode) return [];

            return [...mockRecommendations].sort(
                (a, b) => b.matchPercentage - a.matchPercentage
            );
        },
        []
    );

    const visibleRecommendations = useMemo(
        () =>
            recommendations.filter(
                (recommendation) =>
                    !hiddenRecommendationIds.includes(recommendation.id)
            ),
        [hiddenRecommendationIds, recommendations]
    );

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setIsLoading(false);
        }, 400);

        return () => clearTimeout(timeoutId);
    }, []);

    function handleOpenProfile(id: RecommendationPreviewData["id"]) {
        setSelectedProfileId(id);
        setIsOpenDialog(true);
    }

    const selectedProfile = visibleRecommendations.find(
        (recommendation) => recommendation.id === selectedProfileId
    );

    if (recommendations.length === 0) return null; /* TODO: add empty placeholder with refresh button */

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
                    recommendations={visibleRecommendations}
                    isLoading={isLoading}
                    onOpenProfile={handleOpenProfile}
                    onSendConnectionRequest={sendConnectionRequest}
                    onDismissRecommendation={dismissRecommendation}
                    isSendingConnectionRequest={isSendingConnectionRequest}
                    isDismissingRecommendation={isDismissingRecommendation}
                />

                <MobileSwipeRecommendations
                    recommendations={visibleRecommendations}
                    isLoading={isLoading}
                    onOpenProfile={handleOpenProfile}
                    onSendConnectionRequest={sendConnectionRequest}
                    onDismissRecommendation={dismissRecommendation}
                    isSendingConnectionRequest={isSendingConnectionRequest}
                    isDismissingRecommendation={isDismissingRecommendation}
                />
            </FittedPageLayout>
        </>
    );
}
