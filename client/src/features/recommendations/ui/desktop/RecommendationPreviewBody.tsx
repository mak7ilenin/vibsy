import { CardContent } from "@/shared/ui/card";

import RecommendationHighlights from "./RecommendationHighlights";
import RecommendationReasons from "./RecommendationReasons";

import type { RecommendationPreviewData } from "../../model/types";

type RecommendationPreviewBodyProps = {
    recommendation: RecommendationPreviewData;
};

export default function RecommendationPreviewBody({
    recommendation,
}: RecommendationPreviewBodyProps) {
    const reasons = recommendation.reasons?.filter(Boolean).slice(0, 3) ?? [];
    const hasReasons = reasons.length > 0;

    return (
        <CardContent className="min-h-0 flex-1 overflow-hidden pb-3">
            {hasReasons ? (
                <RecommendationReasons reasons={reasons} />
            ) : (
                <RecommendationHighlights recommendation={recommendation} />
            )}
        </CardContent>
    );
}