export default function SwipeRecommendationsEmpty() {
    return (
        <div className="lg:hidden h-full w-full min-h-0 overflow-hidden">
            <div className="flex h-full min-h-0 items-center justify-center px-6 text-center">
                <div>
                    <h2 className="font-heading text-2xl font-semibold">
                        No more recommendations
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                        Check back later for more people.
                    </p>
                </div>
            </div>
        </div>
    );
}
