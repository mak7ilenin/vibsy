import { MapPin } from "lucide-react";
import { Separator } from "@/shared/ui/separator"
import type { RecommendationPreviewData } from "../model/types";
import { formatDistanceKm } from "../lib/formatDistanceKm";

type RecommendationPreviewLocationProps = {
    recommendation: RecommendationPreviewData;
    iconSize?: number;
    gap?: number;
}

export default function RecommendationPreviewLocation({
    recommendation,
    iconSize = 20,
    gap = 4.5
}: RecommendationPreviewLocationProps) {
    const distanceLabel = formatDistanceKm(recommendation.distanceKm);

    return (
        <div
            className='flex text-secondary-foreground'
            style={{ gap: `calc(var(--spacing) * ${gap})` }}
        >
            <div className="flex items-center gap-2">
                <MapPin size={iconSize} strokeWidth={1.5} />
                <span>{recommendation.location.name}</span>
            </div>

            <Separator
                className="h-4 self-center!"
                orientation="vertical"
            />

            <span>{distanceLabel} km away</span>
        </div>
    );
}