import { Heart, X } from "lucide-react";
import { Button } from "@/shared/ui/button";

type SwipeRecommendationActionsProps = {
    onLike?: () => void;
    onDislike?: () => void;
    disabled?: boolean;
}

export default function SwipeRecommendationActions({
    onLike,
    onDislike,
    disabled
}: SwipeRecommendationActionsProps) {
    if (disabled) return;

    return (
        <div className="shrink-0 flex items-center justify-center gap-6">
            <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={onDislike}
                aria-label="Dislike recommendation"
                className="h-16 w-16 rounded-full"
            >
                <X className="size-7" strokeWidth={1.8} />
            </Button>

            <Button
                type="button"
                variant="primary"
                size="icon"
                onClick={onLike}
                aria-label="Like recommendation"
                className="h-16 w-16 rounded-full shadow-lg"
            >
                <Heart className="size-7" fill="currentColor" strokeWidth={1.8} />
            </Button>
        </div>
    )
}
