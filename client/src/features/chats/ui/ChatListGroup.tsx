import { groupChatsByDate } from "../lib/groupChatsByDate";
import type { ChatViewModel } from "../model/types";

import ChatListItem from "./ChatListItem";

type ChatListGroupProps = {
    chats: ChatViewModel[];
    selectedChatId: number | null;
    authUserId: number;
    onSelectChat: (chat: ChatViewModel) => void;
};

export default function ChatListGroup({
    chats,
    selectedChatId,
    authUserId,
    onSelectChat,
}: ChatListGroupProps) {
    const groups = groupChatsByDate(chats);

    return (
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
    );
}