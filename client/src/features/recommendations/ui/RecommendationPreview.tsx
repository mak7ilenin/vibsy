import { MapPin, Sparkles, Send, Eye } from "lucide-react";

import {
    Card,
    CardHeader,
    CardContent,
    CardTitle,
    CardAction,
    CardFooter
} from "@/shared/ui/card";
import { Separator } from "@/shared/ui/separator";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

import AvatarPlaceholder from "@/entities/profile/ui/AvatarPlaceholder";
import RecommendationPreviewSkeleton from "./RecommendationPreviewSkeleton";

import { getActivityLevelText } from "@/entities/profile/lib";
import type { RecommendationPreviewData } from "../model/types";

type RecommendationPreviewProps = {
    recommendation: RecommendationPreviewData | null;
    isLoading?: boolean;
}

export default function RecommendationPreview({
    recommendation,
    isLoading
}: RecommendationPreviewProps) {
    if (isLoading) return <RecommendationPreviewSkeleton />;
    if (!recommendation) return;

    const badgesList = recommendation ? [
        recommendation.vibe.replaceAll('_', ' '),
        getActivityLevelText(recommendation.activityLevel),
        `${recommendation.cortisol} cortisol`,
    ] : [];

    return (
        <Card className="flex flex-row gap-8 flex-1 h-130">
            <div className="flex h-full aspect-9/16 shrink-0">
                {recommendation.avatar ? (
                    <img
                        src={recommendation.avatar}
                        alt={`${recommendation.firstName}'s profile photo`}
                        className="h-full w-full object-cover rounded-xl"
                    />
                ) : (
                    <AvatarPlaceholder variant={recommendation.gender} />
                )}
            </div>

            <div className="flex flex-col flex-1 justify-between">
                <CardHeader className="flex flex-col">
                    <CardAction className="w-full text-(--text-primary-light) text-right font-medium">
                        {recommendation.matchPercentage}% match
                    </CardAction>

                    <CardTitle className="text-2xl font-heading font-semibold mb-2">
                        {recommendation.firstName}, {recommendation.age}
                    </CardTitle>

                    <div className="flex gap-4.5 text-secondary-foreground">
                        <div className="flex items-center gap-2">
                            <MapPin size={20} strokeWidth={1.5} />
                            <span>{recommendation.location.name}</span>
                        </div>

                        <Separator
                            className="h-4 self-center!"
                            orientation="vertical"
                        />

                        <span>{recommendation.distanceKm} km away</span>
                    </div>

                    <div className="flex flex-wrap gap-x-1 gap-y-2 my-3 capitalize">
                        {badgesList.map((badge) => (
                            <Badge
                                key={badge}
                                variant='secondary'
                                className="p-3"
                            >
                                {badge}
                            </Badge>
                        ))}
                    </div>

                    <p className="mt-1! mb-1!">{recommendation.aboutMe}</p>
                </CardHeader>

                <Separator className="opacity-60" />

                <CardContent className="mt-2">
                    <div className="flex gap-3 text-primary mb-3">
                        <Sparkles strokeWidth={1.7} size={22} />
                        <h3 className="text-base font-semibold">Why this match</h3>
                    </div>

                    <ul className="space-y-2 text-sm">
                        {recommendation.reasons.map((reason) => (
                            <li key={reason} className="flex gap-2 text-secondary-foreground">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                <span>{reason}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>

                <CardFooter className="grid grid-cols-2 gap-3 border-0">
                    <Button variant='secondary'>
                        <Eye strokeWidth={1.5} />
                        View profile
                    </Button>

                    <Button variant='primary'>
                        <Send size={18} />
                        Say hi
                    </Button>
                </CardFooter>
            </div>
        </Card>
    )
}
