import { useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router";

import type { ChatViewModel } from "../model/types";
import { getSelectedChatId } from "./getSelectedChatId";

export function useSelectedChat(
    chats: ChatViewModel[] | undefined,
    isChatsReady: boolean
) {
    const navigate = useNavigate();
    const params = useParams<{ chatId?: string }>();

    const selectedChatId = useMemo(
        () => getSelectedChatId(params.chatId),
        [params.chatId]
    );

    const selectedChat = useMemo(
        () => chats?.find((chat) => chat.chat.id === selectedChatId) ?? null,
        [chats, selectedChatId]
    );

    useEffect(() => {
        if (!params.chatId) return;

        const parsedChatId = getSelectedChatId(params.chatId);

        if (parsedChatId === null) {
            navigate("/chats", { replace: true });
            return;
        }

        if (!isChatsReady || !chats) return;

        const chatExists = chats.some((chat) => chat.chat.id === parsedChatId);

        if (!chatExists) {
            navigate("/chats", { replace: true });
        }
    }, [chats, isChatsReady, navigate, params.chatId]);

    return {
        selectedChatId,
        selectedChat,
        isChatRouteOpen: selectedChatId !== null,
    };
}
