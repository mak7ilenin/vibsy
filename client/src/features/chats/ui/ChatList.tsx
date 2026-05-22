import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";

import { groupChatsByDate } from "../lib/groupChatsByDate";
import type { ChatParticipant, ChatViewModel } from "../model/types";
import { ChatListSkeleton } from "./ChatSkeleton";
import ChatListItem from "./ChatListItem";
import EmptyChatState from "./EmptyChatState";

type ChatListProps = {
    chats: ChatViewModel[];
    authUserId: number;
    selectedChatId: number | null;
    isLoading: boolean;
    onSelectChat: (chat: ChatViewModel, participant: ChatParticipant) => void;
};

export default function ChatList({
    chats,
    authUserId,
    selectedChatId,
    isLoading,
    onSelectChat,
}: ChatListProps) {
    const groups = groupChatsByDate(chats);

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
                    <div className="space-y-5">
                        {groups.map((group) => (
                            <section key={group.label}>
                                <h2 className="mb-1! px-3 text-xs font-medium uppercase text-muted-foreground">
                                    {group.label}
                                </h2>
                                <div className="space-y-1">
                                    {group.chats.map((chat) => (
                                        <ChatListItem
                                            key={chat.chat.id}
                                            chat={chat}
                                            authUserId={authUserId}
                                            isSelected={chat.chat.id === selectedChatId}
                                            onSelect={onSelectChat}
                                        />
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
