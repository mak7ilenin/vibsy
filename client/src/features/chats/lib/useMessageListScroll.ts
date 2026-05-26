import { useEffect, useRef } from "react";

type UseMessageListScrollParams = {
    isLoading: boolean;
    isFetchingOlder: boolean;
    messagesCount: number;
};

export function useMessageListScroll({
    isLoading,
    isFetchingOlder,
    messagesCount,
}: UseMessageListScrollParams) {
    const viewportRef = useRef<HTMLDivElement | null>(null);
    const firstUnreadRef = useRef<HTMLDivElement | null>(null);
    const previousScrollHeightRef = useRef<number | null>(null);
    const hasScrolledInitiallyRef = useRef(false);

    useEffect(() => {
        const viewport = viewportRef.current;

        if (!viewport || hasScrolledInitiallyRef.current || isLoading) return;

        if (firstUnreadRef.current) {
            firstUnreadRef.current.scrollIntoView({ block: "center" });
        } else {
            viewport.scrollTop = viewport.scrollHeight;
        }

        hasScrolledInitiallyRef.current = true;
    }, [isLoading, messagesCount]);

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