import { useCallback, useEffect, useRef, useState } from "react";

import { useChatSocket } from "./useChatSocket";

const TYPING_PUBLISH_THROTTLE_MS = 1500;
const TYPING_IDLE_TIMEOUT_MS = 2500;
const TYPING_INDICATOR_TIMEOUT_MS = 3500;

type UseChatTypingParams = {
    chatId: number | null;
    authUserId: number;
};

export function useChatTyping({ chatId, authUserId }: UseChatTypingParams) {
    const { isConnected, sendTyping, subscribeToTyping } = useChatSocket();
    const [participantTypingChatId, setParticipantTypingChatId] = useState<
        number | null
    >(null);
    const isTypingRef = useRef(false);
    const lastTypingSentAtRef = useRef(0);
    const idleTimeoutRef = useRef<number | null>(null);
    const indicatorTimeoutRef = useRef<number | null>(null);

    const clearIdleTimeout = useCallback(() => {
        if (idleTimeoutRef.current == null) return;

        window.clearTimeout(idleTimeoutRef.current);
        idleTimeoutRef.current = null;
    }, []);

    const clearIndicatorTimeout = useCallback(() => {
        if (indicatorTimeoutRef.current == null) return;

        window.clearTimeout(indicatorTimeoutRef.current);
        indicatorTimeoutRef.current = null;
    }, []);

    const publishTyping = useCallback(
        (typing: boolean) => {
            if (!isConnected || chatId == null) return;

            sendTyping(chatId, typing);
        },
        [chatId, isConnected, sendTyping]
    );

    const handleStopTyping = useCallback(() => {
        clearIdleTimeout();

        if (!isTypingRef.current) return;

        isTypingRef.current = false;
        lastTypingSentAtRef.current = 0;
        publishTyping(false);
    }, [clearIdleTimeout, publishTyping]);

    const handleInputChange = useCallback(() => {
        if (!isConnected || chatId == null) return;

        const now = Date.now();

        if (
            !isTypingRef.current ||
            now - lastTypingSentAtRef.current >= TYPING_PUBLISH_THROTTLE_MS
        ) {
            publishTyping(true);
            isTypingRef.current = true;
            lastTypingSentAtRef.current = now;
        }

        clearIdleTimeout();
        idleTimeoutRef.current = window.setTimeout(
            handleStopTyping,
            TYPING_IDLE_TIMEOUT_MS
        );
    }, [
        chatId,
        clearIdleTimeout,
        handleStopTyping,
        isConnected,
        publishTyping,
    ]);

    useEffect(() => {
        if (!isConnected || chatId == null) return;

        const unsubscribe = subscribeToTyping(chatId, (event) => {
            if (event.senderId === authUserId) return;

            clearIndicatorTimeout();

            if (!event.typing) {
                setParticipantTypingChatId(null);
                return;
            }

            setParticipantTypingChatId(event.chatId);
            indicatorTimeoutRef.current = window.setTimeout(() => {
                setParticipantTypingChatId(null);
                indicatorTimeoutRef.current = null;
            }, TYPING_INDICATOR_TIMEOUT_MS);
        });

        return () => unsubscribe?.();
    }, [
        authUserId,
        chatId,
        clearIndicatorTimeout,
        isConnected,
        subscribeToTyping,
    ]);

    useEffect(() => {
        return () => {
            clearIdleTimeout();
            clearIndicatorTimeout();

            if (!isTypingRef.current || !isConnected || chatId == null) return;

            sendTyping(chatId, false);
            isTypingRef.current = false;
            lastTypingSentAtRef.current = 0;
        };
    }, [chatId, clearIdleTimeout, clearIndicatorTimeout, isConnected, sendTyping]);

    return {
        isParticipantTyping: participantTypingChatId === chatId,
        handleInputChange,
        handleStopTyping,
    };
}
