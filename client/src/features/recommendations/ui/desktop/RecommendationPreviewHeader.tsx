import {
    CardAction,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/shared/ui/card";

import RecommendationPreviewBadges from "../RecommendationPreviewBadges";
import RecommendationPreviewLocation from "../RecommendationPreviewLocation";

import type { RecommendationPreviewData } from "../../model/types";
import {
    headerClasses,
    actionClasses,
    badgesClasses,
    descriptionClasses,
    emptyDescriptionClasses,
    titleClasses
} from "../../lib/getRecommendationHeaderClasses";

type RecommendationPreviewHeaderProps = {
    recommendation: RecommendationPreviewData;
    layout: 'mobile' | 'desktop'
};

export default function RecommendationPreviewHeader({
    recommendation,
    layout
}: RecommendationPreviewHeaderProps) {
    return (
        <CardHeader className={headerClasses[layout]}>
            <CardAction className={actionClasses[layout]}>
                {recommendation.matchPercentage}% match
            </CardAction>

            <CardTitle className={titleClasses[layout]}>
                {recommendation.firstName}, {recommendation.age}
            </CardTitle>

            <RecommendationPreviewLocation
                recommendation={recommendation}
                iconSize={layout === "mobile" ? 16 : undefined}
                gap={layout === "mobile" ? 3 : undefined}
            />

            <RecommendationPreviewBadges
                recommendation={recommendation}
                maxRows={1}
                className={badgesClasses[layout]}
            />

            {recommendation.aboutMe ? (
                <CardDescription className={descriptionClasses[layout]}>
                    {recommendation.aboutMe}
                </CardDescription>
            ) : (
                <CardDescription className={emptyDescriptionClasses[layout]}>
                    No bio yet, but their profile still has a few details worth
                    checking.
                </CardDescription>
            )}
        </CardHeader>
    );
}