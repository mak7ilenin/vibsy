import { useCallback, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/shared/api/errors";
import { Card } from "@/shared/ui/card";

import { useMarkChatMessagesAsRead } from "../api/mutations";
import { useChatTyping } from "../lib/useChatTyping";
import { useChatSocket } from "../lib/useChatSocket";
import { useSubscribeToChatMessages } from "../lib/useSubscribeToChatMessages";
import { getChatDisplayName } from "../lib/getChatDisplayName";
import { useChatMessagesView } from "../lib/useChatMessagesView";
import { useMessageListScroll } from "../lib/useMessageListScroll";
import { chatQueryKeys } from "../model/queryKeys";
import type { ChatParticipant, ChatViewModel } from "../model/types";

import ChatHeader from "./ChatHeader";
import EmptyChatState from "./EmptyChatState";
import MessageInput from "./MessageInput";
import MessageList from "./MessageList";

type ChatWindowProps = {
    chat: ChatViewModel | null;
    participant: ChatParticipant | null;
    authUserId: number;
    isResolvingChat?: boolean;
    onBack?: () => void;
    onReadStateChange?: (state: {
        chatId: number | null;
        isAtBottom: boolean;
    }) => void;
};

const MARK_AS_READ_DELAY_MS = 400;

export default function ChatWindow({
    chat,
    participant,
    authUserId,
    isResolvingChat,
    onBack,
    onReadStateChange,
}: ChatWindowProps) {
    const queryClient = useQueryClient();
    const { isConnected, sendMessage } = useChatSocket();
    const markAsReadMutation = useMarkChatMessagesAsRead(authUserId);
    const pendingMarkReadChatIdsRef = useRef(new Set<number>());
    const markAsReadTimeoutRef = useRef<number | null>(null);
    const {
        chatId,
        messages,
        messagesQuery,
        unreadCount,
        firstUnreadMessageId,
        clearUnreadDivider,
        showUnreadDividerAt,
    } = useChatMessagesView(chat, authUserId);

    const clearLocalUnreadCaches = useCallback(
        (readChatId: number) => {
            queryClient.setQueryData<ChatViewModel[]>(
                chatQueryKeys.list(),
                (oldChats = []) =>
                    oldChats.map((item) =>
                        item.chat.id === readChatId
                            ? {
                                ...item,
                                chat: {
                                    ...item.chat,
                                    unreadCount: 0,
                                },
                            }
                            : item
                    )
            );
        },
        [queryClient]
    );

    const scheduleMarkAsRead = useCallback(
        (readChatId: number | null) => {
            if (readChatId == null || authUserId == null) return;

            clearLocalUnreadCaches(readChatId);

            if (markAsReadTimeoutRef.current != null) {
                window.clearTimeout(markAsReadTimeoutRef.current);
            }

            markAsReadTimeoutRef.current = window.setTimeout(() => {
                markAsReadTimeoutRef.current = null;

                if (pendingMarkReadChatIdsRef.current.has(readChatId)) return;

                pendingMarkReadChatIdsRef.current.add(readChatId);
                markAsReadMutation.mutate(readChatId, {
                    onSettled: () => {
                        pendingMarkReadChatIdsRef.current.delete(readChatId);
                    },
                });
            }, MARK_AS_READ_DELAY_MS);
        },
        [authUserId, clearLocalUnreadCaches, markAsReadMutation]
    );

    useEffect(() => {
        if (chatId == null || unreadCount <= 0) return;

        clearUnreadDivider();
        scheduleMarkAsRead(chatId);
    }, [chatId, clearUnreadDivider, scheduleMarkAsRead, unreadCount]);

    const {
        viewportRef,
        firstUnreadRef,
        captureScrollHeightForOlderLoad,
        isAtBottom,
        onOwnMessageAppended,
        onIncomingMessageAppended,
        handleScroll,
    } = useMessageListScroll({
        chatId,
        isChatLoading: messagesQuery.isLoading,
        isFetchingOlder: messagesQuery.isFetchingNextPage,
        messagesCount: messages.length,
        firstUnreadMessageId,
        onReachedBottom: () => {
            clearUnreadDivider();

            if (firstUnreadMessageId != null) {
                scheduleMarkAsRead(chatId);
            }
        },
        onBottomStateChange: (nextIsAtBottom) => {
            onReadStateChange?.({
                chatId,
                isAtBottom: nextIsAtBottom,
            });
        },
    });

    const {
        isParticipantTyping,
        handleInputChange,
        handleStopTyping,
    } = useChatTyping({
        chatId,
        authUserId,
    });

    useEffect(() => {
        onReadStateChange?.({
            chatId,
            isAtBottom,
        });
    }, [chatId, isAtBottom, onReadStateChange]);

    useEffect(() => {
        return () => {
            if (markAsReadTimeoutRef.current != null) {
                window.clearTimeout(markAsReadTimeoutRef.current);
            }
        };
    }, []);

    useSubscribeToChatMessages({
        chatId,
        authUserId,
        isAtBottom,
        onOwnMessageAppended: () => {
            onOwnMessageAppended();

            if (isAtBottom && firstUnreadMessageId != null) {
                clearUnreadDivider();
                scheduleMarkAsRead(chatId);
            }
        },
        onIncomingMessageAppended: () => {
            onIncomingMessageAppended();

            if (isAtBottom) {
                clearUnreadDivider();
                scheduleMarkAsRead(chatId);
            }
        },
        onUnreadIncomingMessageAppended: showUnreadDividerAt,
    });

    async function handleSend(content: string) {
        if (chatId == null || !chat) {
            toast.error("Chat is not ready yet");
            throw new Error("Chat is not ready yet");
        }

        if (!chat.chat.canMessage) {
            toast.error("You can’t send messages because you are no longer connected.");
            throw new Error("Messaging disabled");
        }

        try {
            sendMessage(chatId, content);
        } catch (error) {
            toast.error(`Failed to send message: ${getErrorMessage(error)}`);
            throw error;
        }
    }

    if (!chat || !participant) {
        return (
            <Card className="flex h-full min-h-0 min-w-0 w-full max-w-full overflow-hidden p-0 shadow-none">
                <EmptyChatState
                    title={isResolvingChat ? "Loading chat" : "Select a chat"}
                    description={
                        isResolvingChat
                            ? "Opening the selected conversation."
                            : "Choose a conversation from the list to read and send messages."
                    }
                />
            </Card>
        );
    }

    const canSendMessage = isConnected && chatId != null && chat.chat.canMessage;

    const messageInputNotice = !chat.chat.canMessage
        ? "You can’t send messages because you are no longer connected."
        : !isConnected
            ? "Connecting to chat..."
            : null;

    const participantName = getChatDisplayName(participant);

    return (
        <Card className="flex h-full min-h-0 min-w-0 w-full max-w-full flex-col overflow-hidden gap-0 p-0">
            <ChatHeader
                participant={participant}
                isTyping={isParticipantTyping}
                onBack={onBack}
            />

            {messagesQuery.isError ? (
                <EmptyChatState
                    title="Messages could not load"
                    description={getErrorMessage(messagesQuery.error)}
                />
            ) : messages.length === 0 && !messagesQuery.isLoading ? (
                <div className="flex min-h-0 flex-1 flex-col">
                    <EmptyChatState
                        title="No messages yet"
                        description={`Start the conversation with ${participantName}.`}
                    />
                </div>
            ) : (
                <MessageList
                    viewportRef={viewportRef}
                    firstUnreadRef={firstUnreadRef}
                    messages={messages}
                    authUserId={authUserId}
                    firstUnreadMessageId={firstUnreadMessageId}
                    isLoading={messagesQuery.isLoading}
                    isFetchingOlder={messagesQuery.isFetchingNextPage}
                    hasOlderMessages={!!messagesQuery.hasNextPage}
                    onLoadOlder={() => {
                        captureScrollHeightForOlderLoad();
                        void messagesQuery.fetchNextPage();
                    }}
                    onScroll={handleScroll}
                />
            )}

            {messageInputNotice && (
                <div className="shrink-0 border-t border-border/70 bg-muted/30 px-4 py-2 text-sm text-muted-foreground">
                    {messageInputNotice}
                </div>
            )}

            <MessageInput
                disabled={!canSendMessage}
                placeholder={
                    chat.chat.canMessage
                        ? "Write a message"
                        : "Messaging is disabled"
                }
                onSend={handleSend}
                onTyping={handleInputChange}
                onStopTyping={handleStopTyping}
            />
        </Card>
    );
}
