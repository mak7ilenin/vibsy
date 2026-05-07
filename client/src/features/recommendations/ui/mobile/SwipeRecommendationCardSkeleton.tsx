import { Skeleton } from "@/shared/ui/skeleton";

import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/shared/ui/card";

export default function SwipeRecommendationCardSkeleton() {
    return (
        <Card className="grid h-full min-h-0 w-full grid-rows-[minmax(8rem,1fr)_auto] overflow-hidden p-0">
            <Skeleton className="h-full min-h-0 w-full rounded-none" />

            <div className="shrink-0 px-5 pb-4">
                <CardHeader className="p-0 pt-3">
                    <div className="mb-1 flex items-start justify-between gap-4">
                        <CardTitle>
                            <Skeleton className="h-7 w-28" />
                        </CardTitle>

                        <Skeleton className="h-5 w-20" />
                    </div>

                    <div className="flex items-center gap-3">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-px" />
                        <Skeleton className="h-4 w-20" />
                    </div>

                    <div className="mt-2 flex gap-2 overflow-hidden">
                        <Skeleton className="h-8 w-24 rounded-4xl" />
                        <Skeleton className="h-8 w-20 rounded-4xl" />
                    </div>
                </CardHeader>

                <CardDescription className="mt-3 space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                </CardDescription>

                <CardFooter className="justify-end px-0 pt-3 pb-0">
                    <Skeleton className="h-10 w-28 rounded-full" />
                </CardFooter>
            </div>
        </Card>
    );
}