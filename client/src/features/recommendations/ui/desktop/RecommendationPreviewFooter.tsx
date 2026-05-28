import { Eye, Heart, ThumbsDown } from "lucide-react";

import { Button } from "@/shared/ui/button";
import { CardFooter } from "@/shared/ui/card";

type RecommendationPreviewFooterProps = {
    onOpenProfile: () => void;
    onSendConnectionRequest: () => void;
    onDismissRecommendation: () => void;
    isSendingConnectionRequest?: boolean;
    isDismissingRecommendation?: boolean;
};

export default function RecommendationPreviewFooter({
    onOpenProfile,
    onSendConnectionRequest,
    onDismissRecommendation,
    isSendingConnectionRequest,
    isDismissingRecommendation,
}: RecommendationPreviewFooterProps) {
    return (
        <CardFooter className="grid shrink-0 grid-cols-[1fr_auto_auto] gap-3 border-0 pt-3">
            <Button variant="secondary" onClick={onOpenProfile}>
                <Eye strokeWidth={1.5} />
                View profile
            </Button>

            <Button
                size="icon"
                variant="outline"
                aria-label="Dislike recommendation"
                disabled={isDismissingRecommendation}
                onClick={onDismissRecommendation}
            >
                <ThumbsDown size={18} />
            </Button>

            <Button
                size="icon"
                variant="primary"
                aria-label="Like recommendation"
                disabled={isSendingConnectionRequest}
                onClick={onSendConnectionRequest}
            >
                <Heart fill="currentColor" strokeWidth={1.8} />
            </Button>
        </CardFooter>
    );
}