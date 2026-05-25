import { useMemo } from "react";
import { toast } from "sonner";

import { getErrorMessage } from "@/shared/api/errors";
import { Card } from "@/shared/ui/card";

import {
    useChatMessages,
    useSendChatMessage,
    useUnreadMessagesCount,
} from "../api/queries";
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
};

export default function ChatWindow({
    chat,
    participant,
    authUserId,
    isResolvingChat,
    onBack,
}: ChatWindowProps) {
    const chatId = chat?.chat.id ?? null;
    const messagesQuery = useChatMessages(chatId);
    const unreadCountQuery = useUnreadMessagesCount(chatId);
    const sendMessageMutation = useSendChatMessage(chatId, authUserId);
    const messages = useMemo(
        () =>
            [...(messagesQuery.data?.pages ?? [])]
                .sort((a, b) => a.number - b.number)
                .flatMap((page) => page.content),
        [messagesQuery.data]
    );

    async function handleSend(content: string) {
        try {
            await sendMessageMutation.mutateAsync({ content });
        } catch (error) {
            toast.error(`Failed to send message: ${getErrorMessage(error)}`);
            throw error;
        }
    }

    if (!chat || !participant) {
        return (
            <Card className="flex h-full min-h-0 min-w-0 w-full max-w-full p-0 shadow-none">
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

    return (
        <Card className="h-full min-h-0 min-w-0 w-full max-w-full gap-0 p-0">
            <ChatHeader participant={participant} onBack={onBack} />

            {messagesQuery.isError ? (
                <EmptyChatState
                    title="Messages could not load"
                    description={getErrorMessage(messagesQuery.error)}
                />
            ) : messages.length === 0 && !messagesQuery.isLoading ? (
                <div className="flex min-h-0 flex-1 flex-col">
                    <EmptyChatState
                        title="No messages yet"
                        description={`Start the conversation with ${
                            participant.firstName ?? `User #${participant.id}`
                        }.`}
                    />
                </div>
            ) : (
                <MessageList
                    messages={messages}
                    authUserId={authUserId}
                    unreadCount={unreadCountQuery.data}
                    isLoading={messagesQuery.isLoading}
                    isFetchingOlder={messagesQuery.isFetchingNextPage}
                    hasOlderMessages={!!messagesQuery.hasNextPage}
                    onLoadOlder={() => {
                        void messagesQuery.fetchNextPage();
                    }}
                />
            )}

            <MessageInput
                disabled={sendMessageMutation.isPending}
                onSend={handleSend}
            />
        </Card>
    );
}
