import { DialogHeader, DialogTitle, DialogDescription } from "@/shared/ui/dialog";
import { Skeleton } from "@/shared/ui/skeleton";

function DetailSkeletonRow() {
    return (
        <div className="flex items-center justify-between gap-4 py-1.5">
            <div className="flex items-center gap-2">
                <Skeleton className="size-3.5 rounded-full" />
                <Skeleton className="h-4 w-24" />
            </div>

            <Skeleton className="h-4 w-32" />
        </div>
    );
}

export default function ProfilePreviewDialogSkeleton() {
    return (
        <div
            className="
                grid max-h-[calc(100dvh-2rem)] grid-cols-1
                overflow-y-auto
                md:grid-cols-2 md:overflow-hidden
            "
        >
            <div className="p-3 md:pr-0">
                <div className="relative h-72 md:h-full">
                    <Skeleton className="h-full w-full rounded-2xl" />

                    <Skeleton className="absolute left-4 top-4 h-8 w-24 rounded-full" />

                    <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-background/80 px-4 py-2.5 shadow-sm backdrop-blur-sm">
                        <Skeleton className="h-3 w-16" />
                        <Skeleton className="mt-2 h-4 w-40" />
                    </div>
                </div>
            </div>

            <DialogHeader className="min-w-0 px-5 py-5 md:overflow-y-auto md:px-6 md:py-6">
                <div className="flex items-start justify-between gap-4 pr-8">
                    <div className="min-w-0">
                        <DialogTitle className="h-9 w-44 md:h-10" />
                        <DialogDescription className="mt-3 h-4 w-64 max-w-full" />
                        <Skeleton className="mt-1.5 h-4 w-48 max-w-full" />
                    </div>

                    <Skeleton className="h-7 w-24 shrink-0 rounded-full" />
                </div>

                <section className="mt-4">
                    <Skeleton className="h-5 w-24" />

                    <div className="mt-2 space-y-1.5">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-[92%]" />
                        <Skeleton className="h-4 w-[75%]" />
                    </div>
                </section>

                <section className="mt-4">
                    <Skeleton className="h-5 w-20" />

                    <div className="mt-2 flex flex-wrap gap-2">
                        <Skeleton className="h-6 w-20 rounded-full" />
                        <Skeleton className="h-6 w-24 rounded-full" />
                        <Skeleton className="h-6 w-18 rounded-full" />
                        <Skeleton className="h-6 w-28 rounded-full" />
                    </div>
                </section>

                <section className="mt-4">
                    <div className="flex items-center justify-between gap-4">
                        <Skeleton className="h-5 w-28" />
                        <Skeleton className="h-3 w-24" />
                    </div>

                    <div className="mt-1 divide-y divide-border/60">
                        {Array.from({ length: 7 }).map((_, index) => (
                            <DetailSkeletonRow key={index} />
                        ))}
                    </div>
                </section>

                <section className="mt-4 rounded-2xl bg-muted/35 px-4 py-3">
                    <Skeleton className="h-4 w-36" />
                    <Skeleton className="mt-2 h-4 w-full" />
                    <Skeleton className="mt-1.5 h-4 w-[70%]" />
                </section>
            </DialogHeader>
        </div>
    );
}
