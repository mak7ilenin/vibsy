import { useState, useMemo, useEffect } from "react";
import { toast } from "sonner";

import { mockRecommendations } from "@/features/recommendations/api/seed";
import type { RecommendationPreviewData } from "@/features/recommendations/model/types";
import { getErrorMessage } from "@/shared/api/errors";
import { useSendConnectionRequest } from "@/features/connections/api/queries";
import { useDismissUser } from "@/features/dismissals/api/queries";

import FittedPageLayout from "@/shared/ui/layouts/FittedPageLayout";
import DesktopRecommendations from "@/features/recommendations/ui/desktop/DesktopRecommendations";
import MobileSwipeRecommendations from "@/features/recommendations/ui/mobile/MobileSwipeRecommendations";
import ProfilePreviewDialog from "@/features/profile-preview/ui/ProfilePreviewDialog";

export default function RecommendationsPage() {
    const [selectedProfileId, setSelectedProfileId] =
        useState<RecommendationPreviewData["id"] | null>(null);

    const [isOpenDialog, setIsOpenDialog] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [hiddenRecommendationIds, setHiddenRecommendationIds] = useState<
        RecommendationPreviewData["id"][]
    >([]);
    const sendConnectionRequestMutation = useSendConnectionRequest();
    const dismissUserMutation = useDismissUser();

    const mockData = useMemo(() =>
        [...mockRecommendations].sort(
            (a, b) => b.matchPercentage - a.matchPercentage
        ), []
    );

    const visibleRecommendations = useMemo(
        () =>
            mockData.filter(
                (recommendation) =>
                    !hiddenRecommendationIds.includes(recommendation.id)
            ),
        [hiddenRecommendationIds, mockData]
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

    const selectedProfile = visibleRecommendations.find(
        (recommendation) => recommendation.id === selectedProfileId
    );

    async function handleSendConnectionRequest(
        receiverId: RecommendationPreviewData["id"]
    ) {
        try {
            await sendConnectionRequestMutation.mutateAsync(receiverId);
            setHiddenRecommendationIds((ids) => [...ids, receiverId]);
            toast.success("Connection request sent.");
            return true;
        } catch (error) {
            toast.error(getErrorMessage(error));
            return false;
        }
    }

    async function handleDismissRecommendation(
        dismissedId: RecommendationPreviewData["id"]
    ) {
        try {
            await dismissUserMutation.mutateAsync(dismissedId);
            setHiddenRecommendationIds((ids) => [...ids, dismissedId]);
            toast.success("Recommendation dismissed.");
            return true;
        } catch (error) {
            toast.error(getErrorMessage(error));
            return false;
        }
    }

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
                    recommendations={visibleRecommendations}
                    isLoading={isLoading}
                    onOpenProfile={handleOpenProfile}
                    onSendConnectionRequest={handleSendConnectionRequest}
                    onDismissRecommendation={handleDismissRecommendation}
                    isSendingConnectionRequest={
                        sendConnectionRequestMutation.isPending
                    }
                    isDismissingRecommendation={dismissUserMutation.isPending}
                />

                <MobileSwipeRecommendations
                    recommendations={visibleRecommendations}
                    isLoading={isLoading}
                    onOpenProfile={handleOpenProfile}
                    onSendConnectionRequest={handleSendConnectionRequest}
                    onDismissRecommendation={handleDismissRecommendation}
                    isSendingConnectionRequest={
                        sendConnectionRequestMutation.isPending
                    }
                    isDismissingRecommendation={dismissUserMutation.isPending}
                />
            </FittedPageLayout>
        </>
    );
}
