import { RefreshCwIcon } from "lucide-react";

import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";

type RecommendationsEmptyStateProps = {
    isError?: boolean;
    isRefreshing?: boolean;
    onRefresh: () => void;
};

export default function RecommendationsEmptyState({
    isError = false,
    isRefreshing = false,
    onRefresh,
}: RecommendationsEmptyStateProps) {
    return (
        <div className="flex w-full min-h-90 flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-card/70 p-6 text-center shadow-sm">
            <div className="space-y-2">
                <h2 className="text-lg font-semibold">
                    {isError
                        ? "Could not load recommendations"
                        : "No recommendations yet"}
                </h2>

                <p className="max-w-sm text-sm text-muted-foreground">
                    {isError
                        ? "Something went wrong while loading your recommendations. Try refreshing the list."
                        : "We could not find new matches right now. Try refreshing or check again later."}
                </p>
            </div>

            <Button
                type="button"
                variant="outline"
                onClick={onRefresh}
                disabled={isRefreshing}
            >
                <RefreshCwIcon
                    className={cn("size-4", isRefreshing && "animate-spin")}
                />
                {isRefreshing ? "Refreshing..." : "Refresh"}
            </Button>
        </div>
    );
}