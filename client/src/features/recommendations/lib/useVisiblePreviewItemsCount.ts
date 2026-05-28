import { useLayoutEffect, useRef, useState } from "react";

type UseVisiblePreviewItemsCountParams = {
    itemsCount: number;
    maxCount: number;
};

export function useVisiblePreviewItemsCount({
    itemsCount,
    maxCount,
}: UseVisiblePreviewItemsCountParams) {
    const containerRef = useRef<HTMLElement | null>(null);
    const probeRefs = useRef<Record<number, HTMLDivElement | null>>({});
    const [visibleCount, setVisibleCount] = useState(itemsCount);

    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container || itemsCount === 0) return;

        let frameId: number | null = null;

        const updateVisibleCount = () => {
            if (frameId) cancelAnimationFrame(frameId);

            frameId = requestAnimationFrame(() => {
                const availableHeight = container.clientHeight;
                let nextVisibleCount = 0;

                for (let count = Math.min(itemsCount, maxCount); count >= 1; count -= 1) {
                    const probe = probeRefs.current[count];
                    if (!probe) continue;

                    if (probe.offsetHeight <= availableHeight) {
                        nextVisibleCount = count;
                        break;
                    }
                }

                setVisibleCount(nextVisibleCount);
            });
        };

        updateVisibleCount();

        const observer = new ResizeObserver(updateVisibleCount);
        observer.observe(container);

        window.addEventListener("resize", updateVisibleCount);

        return () => {
            if (frameId) cancelAnimationFrame(frameId);
            observer.disconnect();
            window.removeEventListener("resize", updateVisibleCount);
        };
    }, [itemsCount, maxCount]);

    return {
        containerRef,
        probeRefs,
        visibleCount,
    };
}