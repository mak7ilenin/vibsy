import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";

import type { ChatViewModel } from "../model/types";

import EmptyChatState from "./EmptyChatState";
import ChatListGroup from "./ChatListGroup";
import { ChatListSkeleton } from "./ChatSkeleton";

type ChatListProps = {
    chats: ChatViewModel[];
    selectedChatId: number | null;
    authUserId: number;
    isLoading: boolean;
    onSelectChat: (chat: ChatViewModel) => void;
};

export default function ChatList({
    chats,
    selectedChatId,
    authUserId,
    isLoading,
    onSelectChat,
}: ChatListProps) {
    return (
        <Card className="h-full min-h-0 min-w-0 w-full max-w-full gap-0 p-0 shadow-none">
            <CardHeader className="mb-0 border-b border-border/70 px-4 py-3">
                <CardTitle className="text-base">Chats</CardTitle>
            </CardHeader>

            <CardContent className="min-h-0 flex-1 overflow-y-auto p-3">
                {isLoading ? (
                    <ChatListSkeleton />
                ) : chats.length === 0 ? (
                    <EmptyChatState
                        title="No chats yet"
                        description="When a conversation starts, it will appear here."
                    />
                ) : (
                    <ChatListGroup
                        chats={chats}
                        selectedChatId={selectedChatId}
                        authUserId={authUserId}
                        onSelectChat={onSelectChat}
                    />
                )}
            </CardContent>
        </Card>
    );
}