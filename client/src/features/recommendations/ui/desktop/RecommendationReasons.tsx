import { useMemo } from "react";

import { useVisiblePreviewItemsCount } from '../../lib/useVisiblePreviewItemsCount';
import RecommendationReasonsContent from "./RecommendationReasonsContent";

type RecommendationReasonsProps = {
    reasons: string[];
};

const MAX_REASONS = 3;

export default function RecommendationReasons({
    reasons,
}: RecommendationReasonsProps) {
    const items = useMemo(
        () => reasons.filter(Boolean).slice(0, MAX_REASONS),
        [reasons]
    );

    const { containerRef, probeRefs, visibleCount } = useVisiblePreviewItemsCount({
        itemsCount: items.length,
        maxCount: MAX_REASONS,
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
                            <RecommendationReasonsContent
                                reasons={items.slice(0, count)}
                            />
                        </div>
                    );
                })}
            </div>

            <div className="absolute inset-0 flex flex-col justify-end">
                <RecommendationReasonsContent
                    reasons={items.slice(0, visibleCount)}
                />
            </div>
        </section>
    );
}