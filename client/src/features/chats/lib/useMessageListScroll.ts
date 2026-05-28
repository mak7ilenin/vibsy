import { useEffect, useRef } from "react";

type UseMessageListScrollParams = {
    isLoading: boolean;
    isFetchingOlder: boolean;
    messagesCount: number;
    scrollKey?: string | number | null;
};

export function useMessageListScroll({
    isLoading,
    isFetchingOlder,
    messagesCount,
    scrollKey,
}: UseMessageListScrollParams) {
    const viewportRef = useRef<HTMLDivElement | null>(null);
    const firstUnreadRef = useRef<HTMLDivElement | null>(null);
    const previousScrollHeightRef = useRef<number | null>(null);
    const hasScrolledInitiallyRef = useRef(false);
    const previousScrollKeyRef = useRef<typeof scrollKey>(scrollKey);

    useEffect(() => {
        if (previousScrollKeyRef.current === scrollKey) return;

        previousScrollKeyRef.current = scrollKey;
        previousScrollHeightRef.current = null;
        hasScrolledInitiallyRef.current = false;
    }, [scrollKey]);

    useEffect(() => {
        const viewport = viewportRef.current;

        if (!viewport || hasScrolledInitiallyRef.current || isLoading) return;

        if (firstUnreadRef.current) {
            firstUnreadRef.current.scrollIntoView({ block: "center" });
        } else {
            viewport.scrollTop = viewport.scrollHeight;
        }

        hasScrolledInitiallyRef.current = true;
    }, [isLoading, messagesCount, scrollKey]);

    useEffect(() => {
        const viewport = viewportRef.current;
        const previousScrollHeight = previousScrollHeightRef.current;

        if (!viewport || previousScrollHeight === null || isFetchingOlder) return;

        viewport.scrollTop += viewport.scrollHeight - previousScrollHeight;
        previousScrollHeightRef.current = null;
    }, [isFetchingOlder, messagesCount]);

    function captureScrollHeight() {
        previousScrollHeightRef.current =
            viewportRef.current?.scrollHeight ?? null;
    }

    return {
        viewportRef,
        firstUnreadRef,
        captureScrollHeight,
    };
}
