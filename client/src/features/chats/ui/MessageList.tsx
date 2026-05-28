import { useMemo } from "react";

import { Button } from "@/shared/ui/button";

import { getMessageItems } from "../lib/getMessageItems";
import { useMessageListScroll } from "../lib/useMessageListScroll";
import type { ChatMessageDto } from "../model/types";

import { MessageListSkeleton } from "./ChatSkeleton";
import MessageBubble from "./MessageBubble";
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
    const items = useMemo(
        () => getMessageItems(messages, authUserId),
        [messages, authUserId]
    );

    const { viewportRef, firstUnreadRef, captureScrollHeight } =
        useMessageListScroll({
            isLoading,
            isFetchingOlder,
            messagesCount: messages.length,
        });

    function handleLoadOlder() {
        captureScrollHeight();
        onLoadOlder();
    }

    function handleScroll(event: React.UIEvent<HTMLDivElement>) {
        const viewport = event.currentTarget;

        if (
            viewport.scrollTop <= 24 &&
            hasOlderMessages &&
            !isFetchingOlder
        ) {
            handleLoadOlder();
        }
    }

    if (isLoading) {
        return <MessageListSkeleton />;
    }

    return (
        <div
            ref={viewportRef}
            className="min-h-0 flex-1 overflow-y-auto px-4 py-4"
            onScroll={handleScroll}
        >
            {hasOlderMessages && (
                <div className="mb-4 flex justify-center">
                    <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        disabled={isFetchingOlder}
                        onClick={handleLoadOlder}
                    >
                        {isFetchingOlder ? "Loading..." : "Load older messages"}
                    </Button>
                </div>
            )}

            <div className="space-y-3">
                {items.map((item) => (
                    <div
                        key={item.message.id}
                        ref={
                            item.showUnreadDivider
                                ? firstUnreadRef
                                : undefined
                        }
                    >
                        {item.showDateDivider && (
                            <div className="my-4 text-center text-xs text-muted-foreground">
                                <span className="rounded-full border border-border/70 bg-background/80 px-3 py-1">
                                    {item.dateLabel}
                                </span>
                            </div>
                        )}

                        {item.showUnreadDivider && (
                            <UnreadMessagesDivider count={unreadCount} />
                        )}

                        <MessageBubble
                            message={item.message}
                            isOwn={item.message.senderId === authUserId}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}