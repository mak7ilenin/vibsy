import { MessageCircleIcon } from "lucide-react";

import ProfileAvatar from "@/entities/profile/ui/ProfileAvatar";
import { Badge } from "@/shared/ui/badge";
import { cn } from "@/shared/lib/utils";

import { useChatUserSummary } from "../api/queries";
import { formatChatDate } from "../lib/formatChatDate";
import { getOtherChatUserId } from "../lib/mappers";
import type { ChatParticipant, ChatViewModel } from "../model/types";

type ChatListItemProps = {
    chat: ChatViewModel;
    authUserId: number;
    isSelected: boolean;
    onSelect: (chat: ChatViewModel, participant: ChatParticipant) => void;
};

export default function ChatListItem({
    chat,
    authUserId,
    isSelected,
    onSelect,
}: ChatListItemProps) {
    const otherUserId = getOtherChatUserId(chat.chat, authUserId);
    const participantFromChat = chat.participant;

    const userSummaryQuery = useChatUserSummary(
        participantFromChat ? null : otherUserId
    );

    const participant: ChatParticipant = participantFromChat ?? {
        id: otherUserId,
        firstName: userSummaryQuery.data?.firstName ?? `User #${otherUserId}`,
        location: userSummaryQuery.data?.location ?? "",
        gender: userSummaryQuery.data?.gender ?? "other",
        pictureUrl: userSummaryQuery.data?.pictureUrl ?? "",
        online: false,
    };

    const name = participant.firstName;

    const lastMessagePreview = chat.lastMessage?.content ?? "No messages yet";

    const timeLabel = formatChatDate(
        chat.lastMessage?.createdAt ?? chat.chat.updatedAt
    );

    return (
        <button
            type="button"
            className={cn(
                "flex w-full min-w-0 items-center gap-3 rounded-2xl p-3 text-left transition-colors",
                "border border-transparent hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isSelected && "border-border/70 bg-muted shadow-sm"
            )}
            onClick={() => onSelect(chat, participant)}
        >
            <ProfileAvatar
                src={participant.pictureUrl}
                firstName={name}
                gender="other"
                online={participant.online}
                size="default"
            />

            <div className="min-w-0 flex-1">
                <div className="flex min-w-0 items-start justify-between gap-2">
                    <h3 className="truncate text-sm font-semibold">{name}</h3>
                    {timeLabel && (
                        <span className="shrink-0 text-xs text-muted-foreground">
                            {timeLabel}
                        </span>
                    )}
                </div>

                <div className="mt-1 flex min-w-0 items-center gap-2">
                    <MessageCircleIcon className="size-3.5 shrink-0 text-muted-foreground" />
                    <div className="min-w-0 truncate text-xs text-muted-foreground">
                        {lastMessagePreview}
                    </div>
                    {!!chat.unreadCount && (
                        <Badge className="ml-auto shrink-0 px-2 py-0 text-[0.68rem]">
                            {chat.unreadCount}
                        </Badge>
                    )}
                </div>
            </div>
        </button>
    );
}
