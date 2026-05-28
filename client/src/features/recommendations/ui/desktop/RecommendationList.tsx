import { Card, CardHeader, CardContent, CardTitle } from "@/shared/ui/card";
import { ScrollArea } from "@/shared/ui/scroll-area";

import type { RecommendationListItemData } from '@/features/recommendations/model/types';

import RecommendationListSkeleton from "./RecommendationListSkeleton";
import RecommendationListItem from "./RecommendationListItem";

type RecommendationListProps = {
    selectedRecommendationId: number | null;
    onSelect: (recommendationId: RecommendationListItemData["id"]) => void;
    isLoading?: boolean;
    data: RecommendationListItemData[];
}

export default function RecommendationList({
    selectedRecommendationId,
    onSelect,
    isLoading,
    data
}: RecommendationListProps) {
    if (isLoading) return <RecommendationListSkeleton />

    return (
        <Card className="flex h-full min-w-0 flex-col p-0">
            <CardHeader className="p-6 pb-0">
                <CardTitle className="text-xl">Recommended</CardTitle>
            </CardHeader>

            <CardContent className="flex-1 min-h-0">
                <ScrollArea className="h-full pb-6">
                    <div className="space-y-3 p-6 pb-0 pt-1">
                        {data.map((rec) => (
                            <RecommendationListItem
                                key={rec.id}
                                user={rec}
                                isSelected={selectedRecommendationId === rec.id}
                                onSelect={() => onSelect(rec.id)}
                            />
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}