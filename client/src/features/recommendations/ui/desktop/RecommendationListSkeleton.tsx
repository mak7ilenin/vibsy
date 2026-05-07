import { Skeleton } from "@/shared/ui/skeleton";

import {
    Card,
    CardHeader,
    CardContent,
} from "@/shared/ui/card";
import {
    Item,
    ItemActions,
    ItemContent,
    ItemMedia,
} from "@/shared/ui/item";
import { ScrollArea } from "@/shared/ui/scroll-area";

export default function RecommendationListSkeleton() {
    return (
        <Card className="w-90 h-130 flex-col p-0">
            <CardHeader className="p-6 pb-0">
                <Skeleton className="h-7 w-36" />
            </CardHeader>

            <CardContent className="flex-1 min-h-0">
                <ScrollArea className="h-full pb-6 overflow-clip">
                    <div className="space-y-3 p-6 pb-0 pt-1">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <RecommendationListItemSkeleton key={index} />
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}

function RecommendationListItemSkeleton() {
    return (
        <Item size="lg" variant="outline" className="w-full">
            <ItemMedia className="shrink-0">
                <Skeleton className="h-12 w-12 rounded-full" />
            </ItemMedia>

            <ItemContent className="min-w-0 flex-1 gap-2">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-4 w-36" />
            </ItemContent>

            <ItemActions className="ml-auto flex shrink-0 flex-col items-end gap-2">
                <Skeleton className="h-5 w-10" />
                <Skeleton className="h-4 w-12" />
            </ItemActions>
        </Item>
    );
}