import { useEffect, useMemo, useRef } from "react";

import { Button } from "@/shared/ui/button";

import { formatMessageDate } from "../lib/formatMessageTime";
import type { ChatMessageDto } from "../model/types";
import MessageBubble from "./MessageBubble";
import { MessageListSkeleton } from "./ChatSkeleton";
import UnreadMessagesDivider from "./UnreadMessagesDivider";

type MessageListProps = {
    messages: ChatMessageDto[];
    authUserId: number;
    unreadCount?: number;
    isLoading: boolean;
    isFetchingOlder: boolean;
    hasOlderMessages: boolean;
    onLoadOlder: () => void;
};

export default function MessageList({
    messages,
    authUserId,
    unreadCount,
    isLoading,
    isFetchingOlder,
    hasOlderMessages,
    onLoadOlder,
}: MessageListProps) {
    const viewportRef = useRef<HTMLDivElement | null>(null);
    const previousScrollHeightRef = useRef<number | null>(null);
    const hasScrolledInitiallyRef = useRef(false);
    // The current message DTO exposes isRead, so the first unread item can be
    // found only among loaded messages. A backend firstUnreadMessageId would
    // allow precise initial positioning even when it lives on another page.
    const firstUnreadMessageId = useMemo(
        () =>
            messages.find(
                (message) => !message.isRead && message.senderId !== authUserId
            )?.id,
        [authUserId, messages]
    );
    const firstUnreadRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const viewport = viewportRef.current;
        if (!viewport || hasScrolledInitiallyRef.current || isLoading) return;

        if (firstUnreadRef.current) {
            firstUnreadRef.current.scrollIntoView({ block: "center" });
        } else {
            viewport.scrollTop = viewport.scrollHeight;
        }

        hasScrolledInitiallyRef.current = true;
    }, [isLoading, messages.length]);

    useEffect(() => {
        const viewport = viewportRef.current;
        const previousScrollHeight = previousScrollHeightRef.current;

        if (!viewport || previousScrollHeight === null || isFetchingOlder) return;

        viewport.scrollTop += viewport.scrollHeight - previousScrollHeight;
        previousScrollHeightRef.current = null;
    }, [isFetchingOlder, messages.length]);

    if (isLoading) return <MessageListSkeleton />;

    return (
        <div
            ref={viewportRef}
            className="min-h-0 flex-1 overflow-y-auto px-4 py-4"
            onScroll={(event) => {
                const viewport = event.currentTarget;

                if (
                    viewport.scrollTop <= 24 &&
                    hasOlderMessages &&
                    !isFetchingOlder
                ) {
                    previousScrollHeightRef.current = viewport.scrollHeight;
                    onLoadOlder();
                }
            }}
        >
            {hasOlderMessages && (
                <div className="mb-4 flex justify-center">
                    <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        disabled={isFetchingOlder}
                        onClick={() => {
                            previousScrollHeightRef.current =
                                viewportRef.current?.scrollHeight ?? null;
                            onLoadOlder();
                        }}
                    >
                        {isFetchingOlder ? "Loading..." : "Load older messages"}
                    </Button>
                </div>
            )}

            <div className="space-y-3">
                {messages.map((message, index) => {
                    const previousMessage = messages[index - 1];
                    const currentDate = formatMessageDate(message.createdAt);
                    const previousDate = formatMessageDate(previousMessage?.createdAt);
                    const showDateDivider = currentDate && currentDate !== previousDate;
                    const showUnreadDivider =
                        firstUnreadMessageId !== undefined &&
                        message.id === firstUnreadMessageId;

                    return (
                        <div
                            key={message.id}
                            ref={showUnreadDivider ? firstUnreadRef : undefined}
                        >
                            {showDateDivider && (
                                <div className="my-4 text-center text-xs text-muted-foreground">
                                    <span className="rounded-full border border-border/70 bg-background/80 px-3 py-1">
                                        {currentDate}
                                    </span>
                                </div>
                            )}

                            {showUnreadDivider && (
                                <UnreadMessagesDivider count={unreadCount} />
                            )}

                            <MessageBubble
                                message={message}
                                isOwn={message.senderId === authUserId}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
