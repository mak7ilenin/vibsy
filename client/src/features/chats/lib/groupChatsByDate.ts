import { getChatDateSection } from "./formatChatDate";
import type { EnrichedChat } from "../model/types";

export type ChatDateGroup = {
    label: string;
    chats: EnrichedChat[];
};

export function groupChatsByDate(chats: EnrichedChat[]): ChatDateGroup[] {
    const groups = new Map<string, EnrichedChat[]>();

    for (const chat of chats) {
        const label = getChatDateSection(chat.lastMessage?.createdAt ?? chat.updatedAt);
        groups.set(label, [...(groups.get(label) ?? []), chat]);
    }

    return Array.from(groups.entries()).map(([label, groupedChats]) => ({
        label,
        chats: groupedChats,
    }));
}
