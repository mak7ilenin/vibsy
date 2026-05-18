import { Sparkles, Eye, ThumbsDown, Heart } from "lucide-react";

import {
    Card,
    CardHeader,
    CardContent,
    CardTitle,
    CardAction,
    CardFooter
} from "@/shared/ui/card";
import { Separator } from "@/shared/ui/separator";
import { Button } from "@/shared/ui/button";

import RecommendationPreviewSkeleton from "./RecommendationPreviewSkeleton";
import RecommendationPreviewBadges from "../RecommendationPreviewBadges";
import RecommendationPreviewLocation from "../RecommendationPreviewLocation";
import ProfilePicture from "@/entities/profile/ui/ProfilePicture";

import type { RecommendationPreviewData } from "../../model/types";

type RecommendationPreviewProps = {
    recommendation: RecommendationPreviewData | null;
    isLoading?: boolean;
    onOpenProfile: () => void;
    onSendConnectionRequest: () => void;
    onDismissRecommendation: () => void;
    isSendingConnectionRequest?: boolean;
    isDismissingRecommendation?: boolean;
}

export default function RecommendationPreview({
    recommendation,
    isLoading,
    onOpenProfile,
    onSendConnectionRequest,
    onDismissRecommendation,
    isSendingConnectionRequest,
    isDismissingRecommendation,
}: RecommendationPreviewProps) {
    if (isLoading || !recommendation) return <RecommendationPreviewSkeleton />;

    return (
        <Card className="flex h-full min-w-0 flex-row gap-4 overflow-hidden p-5 xl:gap-8 xl:p-6">
            <ProfilePicture
                avatar={recommendation.avatar}
                firstName={recommendation.firstName}
                gender={recommendation.gender}
                aspect="9/16"
                className="h-full max-w-[45%] rounded-xl"
            />

            <div className="flex min-w-0 flex-col flex-1 justify-between">
                <CardHeader className="flex flex-col">
                    <CardAction className="w-full text-primary text-right font-medium">
                        {recommendation.matchPercentage}% match
                    </CardAction>

                    <CardTitle className="mb-2 font-heading text-xl font-semibold xl:text-2xl">
                        {recommendation.firstName}, {recommendation.age}
                    </CardTitle>

                    <RecommendationPreviewLocation recommendation={recommendation} />
                    <RecommendationPreviewBadges
                        recommendation={recommendation}
                        maxRows={1}
                        className="my-3 xl:maxRows-2"
                    />

                    <p className="line-clamp-3 xl:line-clamp-4">
                        {recommendation.aboutMe}
                    </p>
                </CardHeader>

                <Separator className="opacity-60" />

                <CardContent className="mt-2">
                    <div className="flex gap-3 text-primary mb-3">
                        <Sparkles strokeWidth={1.7} size={22} />
                        <h3 className="text-base font-semibold">Why this match</h3>
                    </div>

                    <ul className="space-y-2 text-sm">
                        {recommendation.reasons.map((reason, index) => (index < 3) && (
                            <li key={reason} className="flex gap-2 text-secondary-foreground">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                <span>{reason}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>

                <CardFooter className="grid grid-cols-[1fr_auto_auto] gap-3 border-0">
                    <Button
                        variant='secondary'
                        onClick={onOpenProfile}
                        disabled={isLoading || !recommendation}
                    >
                        <Eye strokeWidth={1.5} />
                        View profile
                    </Button>

                    <Button
                        size='icon'
                        variant='outline'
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
            </div>
        </Card>
    )
}
