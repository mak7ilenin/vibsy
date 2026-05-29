import { useCallback, useEffect, useRef, useState } from "react";

const BOTTOM_THRESHOLD = 32;

type UseMessageListScrollParams = {
    chatId: number | null;
    isChatLoading: boolean;
    isFetchingOlder: boolean;
    messagesCount: number;
    firstUnreadMessageId: number | null;
    onReachedBottom?: () => void;
    onBottomStateChange?: (isAtBottom: boolean) => void;
};

function isViewportAtBottom(element: HTMLElement, threshold = BOTTOM_THRESHOLD) {
    return (
        element.scrollHeight - element.scrollTop - element.clientHeight <=
        threshold
    );
}

export function useMessageListScroll({
    chatId,
    isChatLoading,
    isFetchingOlder,
    messagesCount,
    firstUnreadMessageId,
    onReachedBottom,
    onBottomStateChange,
}: UseMessageListScrollParams) {
    const viewportRef = useRef<HTMLDivElement | null>(null);
    const firstUnreadRef = useRef<HTMLDivElement | null>(null);
    const olderLoadScrollSnapshotRef = useRef<{
        scrollHeight: number;
        scrollTop: number;
    } | null>(null);
    const hasScrolledInitiallyRef = useRef(false);
    const previousChatIdRef = useRef<number | null>(chatId);
    const wasAtBottomRef = useRef(false);
    const [isAtBottom, setIsAtBottom] = useState(false);

    const updateBottomState = useCallback(
        (nextIsAtBottom: boolean) => {
            setIsAtBottom(nextIsAtBottom);
            onBottomStateChange?.(nextIsAtBottom);

            if (nextIsAtBottom && !wasAtBottomRef.current) {
                onReachedBottom?.();
            }

            wasAtBottomRef.current = nextIsAtBottom;
        },
        [onBottomStateChange, onReachedBottom]
    );

    const handleScroll = useCallback(() => {
        const viewport = viewportRef.current;
        if (!viewport) return;

        updateBottomState(isViewportAtBottom(viewport));
    }, [updateBottomState]);

    useEffect(() => {
        if (previousChatIdRef.current !== chatId) {
            previousChatIdRef.current = chatId;
            olderLoadScrollSnapshotRef.current = null;
            hasScrolledInitiallyRef.current = false;
            wasAtBottomRef.current = false;

            const frameId = window.requestAnimationFrame(() => {
                updateBottomState(false);
            });

            return () => window.cancelAnimationFrame(frameId);
        }
    }, [chatId, updateBottomState]);

    useEffect(() => {
        const viewport = viewportRef.current;
        if (!viewport || hasScrolledInitiallyRef.current || isChatLoading) return;

        if (firstUnreadMessageId != null && firstUnreadRef.current) {
            firstUnreadRef.current.scrollIntoView({ block: "center" });
        } else {
            viewport.scrollTop = viewport.scrollHeight;
        }

        hasScrolledInitiallyRef.current = true;
        updateBottomState(isViewportAtBottom(viewport));
    }, [
        chatId,
        firstUnreadMessageId,
        isChatLoading,
        messagesCount,
        updateBottomState,
    ]);

    useEffect(() => {
        const viewport = viewportRef.current;
        const olderLoadScrollSnapshot = olderLoadScrollSnapshotRef.current;

        if (!viewport || olderLoadScrollSnapshot === null || isFetchingOlder)
            return;

        viewport.scrollTop =
            viewport.scrollHeight -
            olderLoadScrollSnapshot.scrollHeight +
            olderLoadScrollSnapshot.scrollTop;
        olderLoadScrollSnapshotRef.current = null;
        updateBottomState(isViewportAtBottom(viewport));
    }, [isFetchingOlder, messagesCount, updateBottomState]);

    const scrollToBottom = useCallback(() => {
        const viewport = viewportRef.current;
        if (!viewport) return;

        viewport.scrollTop = viewport.scrollHeight;
        updateBottomState(true);
    }, [updateBottomState]);

    const captureScrollHeightForOlderLoad = useCallback(() => {
        const viewport = viewportRef.current;

        olderLoadScrollSnapshotRef.current = viewport
            ? {
                  scrollHeight: viewport.scrollHeight,
                  scrollTop: viewport.scrollTop,
              }
            : null;
    }, []);

    const onOwnMessageAppended = useCallback(() => {
        window.requestAnimationFrame(scrollToBottom);
    }, [scrollToBottom]);

    const onIncomingMessageAppended = useCallback(() => {
        const shouldStayAtBottom = wasAtBottomRef.current;

        window.requestAnimationFrame(() => {
            if (shouldStayAtBottom) {
                scrollToBottom();
                return;
            }

            const viewport = viewportRef.current;
            if (!viewport) return;

            updateBottomState(isViewportAtBottom(viewport));
        });
    }, [scrollToBottom, updateBottomState]);

    return {
        viewportRef,
        firstUnreadRef,
        captureScrollHeightForOlderLoad,
        isAtBottom,
        scrollToBottom,
        onOwnMessageAppended,
        onIncomingMessageAppended,
        handleScroll,
    };
}
