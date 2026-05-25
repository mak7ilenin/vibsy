import { useState } from "react";
import { toast } from "sonner";

import { useAuth } from "@/app/providers/auth";
import { useSendConnectionRequest } from "@/features/connections/api/mutations";
import { useDismissUser } from "@/features/dismissals/api/mutations";
import type { RecommendationPreviewData } from "@/features/recommendations/model/types";
import { getErrorMessage } from "@/shared/api/errors";

export function useRecommendationActions() {
    const { user } = useAuth();
    const [hiddenRecommendationIds, setHiddenRecommendationIds] = useState<
        RecommendationPreviewData["id"][]
    >([]);

    const sendConnectionRequestMutation = useSendConnectionRequest(user?.id ?? 0);
    const dismissUserMutation = useDismissUser();

    function hideRecommendation(id: RecommendationPreviewData["id"]) {
        setHiddenRecommendationIds((ids) =>
            ids.includes(id) ? ids : [...ids, id]
        );
    }

    async function sendConnectionRequest(receiverId: RecommendationPreviewData["id"]) {
        try {
            await sendConnectionRequestMutation.mutateAsync(receiverId);
            hideRecommendation(receiverId);
            toast.success("Connection request sent.");
            return true;
        } catch (error) {
            toast.error(`Failed to send connection request: ${getErrorMessage(error)}`);
            return false;
        }
    }

    async function dismissRecommendation(dismissedId: RecommendationPreviewData["id"]) {
        try {
            await dismissUserMutation.mutateAsync(dismissedId);
            hideRecommendation(dismissedId);
            toast.success("Recommendation dismissed.");
            return true;
        } catch (error) {
            toast.error(`Failed to dismiss recommendation: ${getErrorMessage(error)}`);
            return false;
        }
    }

    return {
        hiddenRecommendationIds,
        sendConnectionRequest,
        dismissRecommendation,
        isSendingConnectionRequest: sendConnectionRequestMutation.isPending,
        isDismissingRecommendation: dismissUserMutation.isPending,
    };
}
