import { useMemo } from "react";

import RecommendationHighlightsContent from "./RecommendationHighlightsContent";
import type { RecommendationPreviewData } from "../../model/types";
import { highlights } from "../../lib/highlights";
import { useVisiblePreviewItemsCount } from '../../lib/useVisiblePreviewItemsCount';

type RecommendationHighlightsProps = {
    recommendation: RecommendationPreviewData;
};

const MAX_HIGHLIGHTS = 3;

export default function RecommendationHighlights({
    recommendation,
}: RecommendationHighlightsProps) {
    const items = useMemo(
        () => highlights(recommendation).slice(0, MAX_HIGHLIGHTS),
        [recommendation]
    );

    const { containerRef, probeRefs, visibleCount } = useVisiblePreviewItemsCount({
        itemsCount: items.length,
        maxCount: MAX_HIGHLIGHTS,
    });

    if (!items.length || visibleCount === 0) return null;

    return (
        <section
            ref={containerRef}
            className="relative h-full min-h-0 w-full overflow-hidden"
        >
            <div
                className="pointer-events-none invisible absolute inset-x-0 top-0"
                aria-hidden="true"
            >
                {Array.from({ length: items.length }, (_, index) => {
                    const count = index + 1;

                    return (
                        <div
                            key={count}
                            ref={(element) => {
                                probeRefs.current[count] = element;
                            }}
                            className="absolute inset-x-0 top-0"
                        >
                            <RecommendationHighlightsContent
                                items={items.slice(0, count)}
                            />
                        </div>
                    );
                })}
            </div>

            <div className="absolute inset-0 flex flex-col justify-end">
                <RecommendationHighlightsContent
                    items={items.slice(0, visibleCount)}
                />
            </div>
        </section>
    );
}