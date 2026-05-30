import { useState } from "react";
import { useNavigate } from "react-router";

import { cn } from "@/shared/lib/utils";

import { useChats } from "../api/queries";
import { useSubscribeToChatList } from "../api/useSubscribeToChatList";
import { useSelectedChat } from "../lib/useSelectedChat";
import type { ChatViewModel } from "../model/types";

import ChatList from "./ChatList";
import ChatWindow from "./ChatWindow";

type ChatLayoutProps = {
    authUserId: number;
};

export default function ChatLayout({ authUserId }: ChatLayoutProps) {
    const navigate = useNavigate();
    const chatsQuery = useChats(authUserId);

    const { selectedChatId, selectedChat, isChatRouteOpen } = useSelectedChat(
        chatsQuery.data,
        chatsQuery.isSuccess
    );

    const [selectedChatReadState, setSelectedChatReadState] = useState<{
        chatId: number | null;
        isAtBottom: boolean;
    }>({
        chatId: null,
        isAtBottom: false,
    });

    useSubscribeToChatList(
        authUserId,
        selectedChatId,
        selectedChatReadState.chatId === selectedChatId &&
            selectedChatReadState.isAtBottom
    );

    const selectedParticipant = selectedChat?.participant ?? null;

    function handleSelectChat(chat: ChatViewModel) {
        navigate(`/chats/${chat.chat.id}`);
    }

    return (
        <div
            className="
                mx-auto flex h-150 min-h-0 min-w-0
                w-full max-w-5xl flex-col overflow-hidden
            "
        >
            {chatsQuery.isError && (
                <div className="mb-4 shrink-0 rounded-lg border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                    Could not load chats.
                </div>
            )}

            <div
                className={cn(
                    "grid min-h-0 min-w-0 flex-1 gap-4",
                    "xl:grid-cols-[22rem_minmax(0,1fr)]"
                )}
            >
                <div
                    className={cn(
                        "min-h-0 min-w-0 overflow-hidden",
                        isChatRouteOpen && "hidden xl:block"
                    )}
                >
                    <ChatList
                        chats={chatsQuery.data ?? []}
                        selectedChatId={selectedChatId}
                        isLoading={chatsQuery.isLoading}
                        onSelectChat={handleSelectChat}
                    />
                </div>

                <div
                    className={cn(
                        "min-h-0 min-w-0 overflow-hidden",
                        !isChatRouteOpen && "hidden xl:block"
                    )}
                >
                    <ChatWindow
                        chat={selectedChat}
                        participant={selectedParticipant}
                        authUserId={authUserId}
                        isResolvingChat={isChatRouteOpen && chatsQuery.isLoading}
                        onBack={() => navigate("/chats")}
                        onReadStateChange={setSelectedChatReadState}
                    />
                </div>
            </div>
        </div>
    );
}
