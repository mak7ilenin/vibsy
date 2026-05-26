import { useMemo, useState } from "react";

import { useRecommendations } from "../api/queries";
import { useRecommendationActions } from "@/features/recommendations/lib/useRecommendationActions";
import type { RecommendationPreviewData } from "@/features/recommendations/model/types";

import DesktopRecommendations from "./desktop/DesktopRecommendations";
import MobileSwipeRecommendations from "./mobile/MobileSwipeRecommendations";
import RecommendationsEmptyState from "./RecommendationsEmptyState";
import ProfilePreview from "@/features/profile-preview/ui/ProfilePreview";

export default function RecommendationsView() {
    const [selectedProfileId, setSelectedProfileId] =
        useState<RecommendationPreviewData["id"] | null>(null);
    const [isOpenDialog, setIsOpenDialog] = useState(false);

    const {
        hiddenRecommendationIds,
        sendConnectionRequest,
        dismissRecommendation,
        isSendingConnectionRequest,
        isDismissingRecommendation,
    } = useRecommendationActions();

    const recommendationsQuery = useRecommendations();

    const recommendations = useMemo(() => {
        return [...(recommendationsQuery.data ?? [])].sort(
            (a, b) => b.matchPercentage - a.matchPercentage
        );
    }, [recommendationsQuery.data]);

    const visibleRecommendations = useMemo(
        () =>
            recommendations.filter(
                (recommendation) =>
                    !hiddenRecommendationIds.includes(recommendation.id)
            ),
        [hiddenRecommendationIds, recommendations]
    );

    function handleOpenProfile(id: RecommendationPreviewData["id"]) {
        setSelectedProfileId(id);
        setIsOpenDialog(true);
    }

    const selectedProfile = visibleRecommendations.find(
        (recommendation) => recommendation.id === selectedProfileId
    );

    const isEmpty =
        !recommendationsQuery.isPending &&
        !recommendationsQuery.isError &&
        visibleRecommendations.length === 0;

    if (recommendationsQuery.isError || isEmpty) {
        return (
            <RecommendationsEmptyState
                isError={recommendationsQuery.isError}
                isRefreshing={recommendationsQuery.isFetching}
                onRefresh={() => recommendationsQuery.refetch()}
            />
        );
    }

    return (
        <>
            <DesktopRecommendations
                recommendations={visibleRecommendations}
                isLoading={recommendationsQuery.isPending}
                onOpenProfile={handleOpenProfile}
                onSendConnectionRequest={sendConnectionRequest}
                onDismissRecommendation={dismissRecommendation}
                isSendingConnectionRequest={isSendingConnectionRequest}
                isDismissingRecommendation={isDismissingRecommendation}
            />

            <MobileSwipeRecommendations
                recommendations={visibleRecommendations}
                isLoading={recommendationsQuery.isPending}
                onOpenProfile={handleOpenProfile}
                onSendConnectionRequest={sendConnectionRequest}
                onDismissRecommendation={dismissRecommendation}
                isSendingConnectionRequest={isSendingConnectionRequest}
                isDismissingRecommendation={isDismissingRecommendation}
            />

            <ProfilePreview
                isOpen={isOpenDialog}
                onOpenChange={(open) => {
                    setIsOpenDialog(open);

                    if (!open) {
                        setSelectedProfileId(null);
                    }
                }}
                profileId={selectedProfileId}
                context={
                    selectedProfile && {
                        distanceKm: selectedProfile.distanceKm,
                        matchPercentage: selectedProfile.matchPercentage,
                        reasons: selectedProfile.reasons,
                    }
                }
                mode="recommendation"
            />
        </>
    );
}
