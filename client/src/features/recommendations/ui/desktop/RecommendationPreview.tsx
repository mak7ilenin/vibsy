import { Card } from "@/shared/ui/card";
import { Separator } from "@/shared/ui/separator";
import ProfilePicture from "@/entities/profile/ui/ProfilePicture";

import RecommendationPreviewSkeleton from "./RecommendationPreviewSkeleton";
import RecommendationPreviewHeader from "./RecommendationPreviewHeader";
import RecommendationPreviewBody from "./RecommendationPreviewBody";
import RecommendationPreviewFooter from "./RecommendationPreviewFooter";

import type { RecommendationPreviewData } from "../../model/types";

type RecommendationPreviewProps = {
    recommendation: RecommendationPreviewData | null;
    isLoading?: boolean;
    onOpenProfile: () => void;
    onSendConnectionRequest: () => void;
    onDismissRecommendation: () => void;
    isSendingConnectionRequest?: boolean;
    isDismissingRecommendation?: boolean;
};

export default function RecommendationPreview({
    recommendation,
    isLoading,
    onOpenProfile,
    onSendConnectionRequest,
    onDismissRecommendation,
    isSendingConnectionRequest,
    isDismissingRecommendation,
}: RecommendationPreviewProps) {
    if (isLoading || !recommendation) {
        return <RecommendationPreviewSkeleton />;
    }

    return (
        <Card className="flex h-full min-w-0 flex-row gap-4 overflow-hidden p-5 xl:gap-8 xl:p-6">
            <ProfilePicture
                avatar={recommendation.avatar}
                firstName={recommendation.firstName}
                gender={recommendation.gender}
                aspect="9/16"
                className="h-full max-w-[45%] rounded-xl"
            />

            <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col">
                <RecommendationPreviewHeader
                    recommendation={recommendation}
                    layout="desktop"
                />

                <RecommendationPreviewBody recommendation={recommendation} />

                <Separator className="shrink-0 opacity-60" />

                <RecommendationPreviewFooter
                    onOpenProfile={onOpenProfile}
                    onSendConnectionRequest={onSendConnectionRequest}
                    onDismissRecommendation={onDismissRecommendation}
                    isSendingConnectionRequest={isSendingConnectionRequest}
                    isDismissingRecommendation={isDismissingRecommendation}
                />
            </div>
        </Card>
    );
}