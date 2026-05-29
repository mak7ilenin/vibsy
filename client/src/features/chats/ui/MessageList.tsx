import { useMemo } from "react";

import { Button } from "@/shared/ui/button";

import { getMessageItems } from "../lib/getMessageItems";
import type { ChatMessageDto } from "../model/types";

import { MessageListSkeleton } from "./ChatSkeleton";
import MessageBubble from "./MessageBubble";
import UnreadMessagesDivider from "./UnreadMessagesDivider";

type MessageListProps = {
    viewportRef: React.RefObject<HTMLDivElement | null>;
    firstUnreadRef: React.RefObject<HTMLDivElement | null>;
    messages: ChatMessageDto[];
    authUserId: number;
    firstUnreadMessageId: number | null;
    isLoading: boolean;
    isFetchingOlder: boolean;
    hasOlderMessages: boolean;
    onLoadOlder: () => void;
    onScroll: (event: React.UIEvent<HTMLDivElement>) => void;
};

export default function MessageList({
    viewportRef,
    firstUnreadRef,
    messages,
    authUserId,
    firstUnreadMessageId,
    isLoading,
    isFetchingOlder,
    hasOlderMessages,
    onLoadOlder,
    onScroll,
}: MessageListProps) {
    const items = useMemo(
        () => getMessageItems(messages, firstUnreadMessageId),
        [messages, firstUnreadMessageId]
    );

    if (isLoading) {
        return <MessageListSkeleton />;
    }

    return (
        <div
            ref={viewportRef}
            className="min-h-0 flex-1 overflow-y-auto px-4 py-4"
            onScroll={onScroll}
        >
            {hasOlderMessages && (
                <div className="mb-4 flex justify-center">
                    <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        disabled={isFetchingOlder}
                        onClick={onLoadOlder}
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
                            <UnreadMessagesDivider />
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