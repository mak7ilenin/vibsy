import { Skeleton } from "@/shared/ui/skeleton";

export function ChatListSkeleton() {
    return (
        <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="flex items-center gap-3 rounded-2xl p-3">
                    <Skeleton className="size-11 rounded-full" />
                    <div className="min-w-0 flex-1 space-y-2">
                        <Skeleton className="h-4 w-2/3" />
                        <Skeleton className="h-3 w-full" />
                    </div>
                    <Skeleton className="h-3 w-10" />
                </div>
            ))}
        </div>
    );
}

export function MessageListSkeleton() {
    return (
        <div className="space-y-4 p-4">
            <Skeleton className="h-12 w-2/3 rounded-2xl" />
            <Skeleton className="ml-auto h-16 w-3/5 rounded-2xl" />
            <Skeleton className="h-10 w-1/2 rounded-2xl" />
            <Skeleton className="ml-auto h-12 w-2/3 rounded-2xl" />
        </div>
    );
}
