import {
    Card,
    CardAction,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter
} from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";

import type { RecommendationPreviewData } from "@/features/recommendations/model/types";

import ProfilePicture from "@/entities/profile/ui/ProfilePicture";
import RecommendationPreviewLocation from "../RecommendationPreviewLocation";
import RecommendationPreviewBadges from "../RecommendationPreviewBadges";

type SwipeRecommendationCardProps = {
    recommendation: RecommendationPreviewData;
    onOpenProfile: () => void;
};

export default function SwipeRecommendationCard({
    recommendation,
    onOpenProfile
}: SwipeRecommendationCardProps) {
    return (
        <Card className="grid h-full min-h-0 w-full grid-rows-[minmax(12rem,1fr)_auto] overflow-hidden p-0">
            <ProfilePicture
                avatar={recommendation.avatar}
                firstName={recommendation.firstName}
                gender={recommendation.gender}
                draggable={true}
                fill
                className="min-h-0 w-full h-full"
            />

            <div className="shrink-0 px-5 pb-4">
                <CardHeader className="p-0 pt-3">
                    <CardAction className="w-full text-primary text-right font-medium">
                        {recommendation.matchPercentage}% match
                    </CardAction>

                    <CardTitle className="text-xl font-heading font-semibold mb-1">
                        {recommendation.firstName}, {recommendation.age}
                    </CardTitle>

                    <RecommendationPreviewLocation
                        recommendation={recommendation}
                        iconSize={16}
                        gap={3}
                    />

                    <RecommendationPreviewBadges
                        recommendation={recommendation}
                        className="mt-2"
                        maxRows={1}
                    />
                </CardHeader>

                <CardDescription className="mb-2 line-clamp-2">
                    {recommendation.aboutMe}
                </CardDescription>

                <CardFooter className="justify-end px-0 pt-3 pb-0">
                    <Button
                        className="font-medium" variant='outline'
                        onClick={onOpenProfile}
                    >
                        Show more
                    </Button>
                </CardFooter>
            </div>
        </Card>
    );
}