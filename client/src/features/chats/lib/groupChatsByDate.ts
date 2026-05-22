import { getChatDateSection } from "./formatChatDate";
import type { ChatViewModel } from "../model/types";

export type ChatDateGroup = {
    label: string;
    chats: ChatViewModel[];
};

export function groupChatsByDate(chats: ChatViewModel[]): ChatDateGroup[] {
    const groups = new Map<string, ChatViewModel[]>();

    for (const chat of chats) {
        const label = getChatDateSection(
            chat.lastMessage?.createdAt ?? chat.chat.updatedAt
        );
        groups.set(label, [...(groups.get(label) ?? []), chat]);
    }

    return Array.from(groups.entries()).map(([label, groupedChats]) => ({
        label,
        chats: groupedChats,
    }));
}
