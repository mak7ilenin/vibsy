import { useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router";

import { cn } from "@/shared/lib/utils";
import FittedPageLayout from "@/shared/ui/layouts/FittedPageLayout";

import { useChatUserSummary, useChats } from "../api/queries";
import { getOtherChatUserId } from "../lib/mappers";
import type { ChatParticipant, ChatViewModel } from "../model/types";
import ChatList from "./ChatList";
import ChatWindow from "./ChatWindow";

type ChatLayoutProps = {
    authUserId: number;
};

export default function ChatLayout({ authUserId }: ChatLayoutProps) {
    const navigate = useNavigate();
    const params = useParams<{ chatId?: string }>();
    const chatsQuery = useChats(authUserId);
    const selectedChatId = useMemo(() => {
        if (!params.chatId) return null;

        const parsedChatId = Number(params.chatId);
        return Number.isInteger(parsedChatId) ? parsedChatId : null;
    }, [params.chatId]);
    const selectedChat = useMemo(
        () =>
            chatsQuery.data?.find((chat) => chat.chat.id === selectedChatId) ??
            null,
        [chatsQuery.data, selectedChatId]
    );
    const selectedOtherUserId = selectedChat
        ? getOtherChatUserId(selectedChat.chat, authUserId)
        : null;
    const selectedUserQuery = useChatUserSummary(
        selectedChat?.participant ? null : selectedOtherUserId
    );
    const selectedParticipant: ChatParticipant | null = selectedChat
        ? selectedChat.participant ?? {
            id: selectedOtherUserId ?? 0,
            name: selectedUserQuery.data?.name ?? `User #${selectedOtherUserId}`,
            pictureUrl: selectedUserQuery.data?.pictureUrl ?? null,
            online: false,
        }
        : null;
    const isChatRouteOpen = selectedChatId !== null;

    useEffect(() => {
        if (!params.chatId) return;

        const parsedChatId = Number(params.chatId);
        if (!Number.isInteger(parsedChatId)) {
            navigate("/chats", { replace: true });
            return;
        }

        if (!chatsQuery.isSuccess) return;

        const chatExists = chatsQuery.data.some(
            (chat) => chat.chat.id === parsedChatId
        );
        if (!chatExists) {
            navigate("/chats", { replace: true });
        }
    }, [chatsQuery.data, chatsQuery.isSuccess, navigate, params.chatId]);

    function handleSelectChat(chat: ChatViewModel) {
        navigate(`/chats/${chat.chat.id}`);
    }

    return (
        <FittedPageLayout>
            <div className="mx-auto flex h-full min-h-0 min-w-0 w-full max-w-5xl flex-col overflow-hidden py-4 sm:py-6">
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
                    <div className={cn("min-h-0 min-w-0", isChatRouteOpen && "hidden xl:block")}>
                        <ChatList
                            chats={chatsQuery.data ?? []}
                            authUserId={authUserId}
                            selectedChatId={selectedChatId}
                            isLoading={chatsQuery.isLoading}
                            onSelectChat={handleSelectChat}
                        />
                    </div>

                    <div className={cn("min-h-0 min-w-0", !isChatRouteOpen && "hidden xl:block")}>
                        <ChatWindow
                            chat={selectedChat}
                            participant={selectedParticipant}
                            authUserId={authUserId}
                            isResolvingChat={isChatRouteOpen && chatsQuery.isLoading}
                            onBack={() => navigate("/chats")}
                        />
                    </div>
                </div>
            </div>
        </FittedPageLayout>
    );
}
