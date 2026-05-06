import { Skeleton } from "@/shared/ui/skeleton";
import { Card, CardContent, CardFooter, CardHeader } from "@/shared/ui/card";
import { Separator } from "@/shared/ui/separator";

export default function RecommendationPreviewSkeleton() {
    return (
        <Card className="flex flex-row gap-8 flex-1 h-130">
            <Skeleton className="h-full aspect-9/16 shrink-0 rounded-xl" />

            <div className="flex flex-col flex-1 justify-between">
                <CardHeader className="flex flex-col">
                    <Skeleton className="ml-auto h-5 w-20" />

                    <Skeleton className="h-8 w-44 mb-2" />

                    <div className="flex items-center gap-4.5">
                        <Skeleton className="h-5 w-32" />
                        <Skeleton className="h-4 w-px" />
                        <Skeleton className="h-5 w-20" />
                    </div>

                    <div className="flex flex-wrap gap-x-2 gap-y-2 my-3">
                        <Skeleton className="h-8 w-20 rounded-full" />
                        <Skeleton className="h-8 w-20 rounded-full" />
                        <Skeleton className="h-8 w-20 rounded-full" />
                    </div>

                    <div className="w-full space-y-2 mt-1">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-11/12" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                </CardHeader>

                <Separator className="opacity-60" />

                <CardContent className="mt-2">
                    <div className="flex gap-3 mb-3">
                        <Skeleton className="h-6 w-6 rounded-md" />
                        <Skeleton className="h-6 w-32" />
                    </div>

                    <div className="space-y-3">
                        <Skeleton className="h-4 w-10/12" />
                        <Skeleton className="h-4 w-11/12" />
                        <Skeleton className="h-4 w-9/12" />
                    </div>
                </CardContent>

                <CardFooter className="grid grid-cols-2 gap-3 border-0">
                    <Skeleton className="h-10 w-full rounded-md" />
                    <Skeleton className="h-10 w-full rounded-md" />
                </CardFooter>
            </div>
        </Card>
    );
}