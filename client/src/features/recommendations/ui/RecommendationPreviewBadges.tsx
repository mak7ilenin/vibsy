import { Badge } from "@/shared/ui/badge";
import type { RecommendationPreviewData } from "../model/types";
import { getActivityLevelText } from "@/entities/profile/lib";

type RecommendationPreviewBadgesProps = {
    recommendation: RecommendationPreviewData;
    className?: string;
    maxRows?: 1 | 2;
}

export default function RecommendationPreviewBadges({
    recommendation,
    className,
    maxRows
}: RecommendationPreviewBadgesProps) {
    const badgesList = recommendation ? [
        recommendation.vibe.replaceAll('_', ' '),
        getActivityLevelText(recommendation.activityLevel),
        `${recommendation.cortisol} cortisol`,
    ] : [];

    return (
        <div
            style={
                maxRows ? { maxHeight: `calc(${maxRows} * 2.25rem + ${maxRows - 1} * 0.5rem)` }
                    : undefined
            }
            className={`
                flex flex-wrap gap-x-1 gap-y-2 capitalize
                ${maxRows && 'overflow-hidden'}
                ${className ?? ''}
            `}
        >
            {badgesList.map((badge) => (
                <Badge
                    key={badge}
                    variant='secondary'
                    className="h-8 px-3 py-0"
                >
                    {badge}
                </Badge>
            ))}
        </div>
    )
}
