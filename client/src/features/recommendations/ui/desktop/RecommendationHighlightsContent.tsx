import { Sparkles } from "lucide-react";

import { highlights } from "../../lib/highlights";

type HighlightItem = ReturnType<typeof highlights>[number];

type RecommendationHighlightsContentProps = {
    items: HighlightItem[];
};

export default function RecommendationHighlightsContent({
    items,
}: RecommendationHighlightsContentProps) {
    return (
        <>
            <div className="mb-3 flex gap-3 text-primary">
                <Sparkles strokeWidth={1.7} size={22} />
                <h3 className="text-base font-semibold">Profile snapshot</h3>
            </div>

            <div className="grid gap-0.5">
                {items.map(({ icon: Icon, label, value }) => (
                    <div
                        key={label}
                        className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/40 px-3 py-2"
                    >
                        <div className="flex h-full items-center">
                            <Icon
                                size={17}
                                strokeWidth={1.7}
                                className="mt-0.5 shrink-0 text-primary"
                            />
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">
                                {label}
                            </p>
                            <p className="line-clamp-1 text-sm font-medium">
                                {value}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}