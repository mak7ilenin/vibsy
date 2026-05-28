import { Card, CardFooter } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";

import type { RecommendationPreviewData } from "@/features/recommendations/model/types";

import ProfilePicture from "@/entities/profile/ui/ProfilePicture";
import RecommendationPreviewHeader from "../desktop/RecommendationPreviewHeader";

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
                <RecommendationPreviewHeader
                    recommendation={recommendation}
                    layout="mobile"
                />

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