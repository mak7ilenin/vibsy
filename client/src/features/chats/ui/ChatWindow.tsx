import { toast } from "sonner";

import { getErrorMessage } from "@/shared/api/errors";
import { Card } from "@/shared/ui/card";

import { useChatTyping } from "../api/useChatTyping";
import { useChatSocket } from "../api/useChatSocket";
import { getChatDisplayName } from "../lib/getChatDisplayName";
import { useChatMessagesView } from "../lib/useChatMessagesView";
import type { ChatParticipant, ChatViewModel } from "../model/types";

import ChatHeader from "./ChatHeader";
import EmptyChatState from "./EmptyChatState";
import MessageInput from "./MessageInput";
import MessageList from "./MessageList";
import { useSubscribeToChatMessages } from "../api/useSubscribeToChatMessages";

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
    const { isConnected, sendMessage } = useChatSocket();
    const { chatId, messages, messagesQuery, unreadCount } = useChatMessagesView(chat);
    const {
        isParticipantTyping,
        handleInputChange,
        handleStopTyping,
    } = useChatTyping({
        chatId,
        authUserId,
    });

    useSubscribeToChatMessages(chatId);

    async function handleSend(content: string) {
        if (chatId == null) {
            toast.error("Chat is not ready yet");
            return;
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
                    messages={messages}
                    authUserId={authUserId}
                    unreadCount={unreadCount}
                    isLoading={messagesQuery.isLoading}
                    isFetchingOlder={messagesQuery.isFetchingNextPage}
                    hasOlderMessages={!!messagesQuery.hasNextPage}
                    onLoadOlder={() => {
                        void messagesQuery.fetchNextPage();
                    }}
                />
            )}

            <MessageInput
                disabled={!isConnected || chatId == null}
                onSend={handleSend}
                onTyping={handleInputChange}
                onStopTyping={handleStopTyping}
            />
        </Card>
    );
}
