import { formatMessageDate } from "./formatMessageTime";
import type { ChatMessageDto } from "../model/types";

export type MessageListItem = {
    message: ChatMessageDto;
    showDateDivider: boolean;
    dateLabel: string | null;
    showUnreadDivider: boolean;
};

export function getFirstUnreadMessageId(
    messages: ChatMessageDto[],
    authUserId: number
) {
    return messages.find(
        (message) => !message.isRead && message.senderId !== authUserId
    )?.id;
}

export function getMessageItems(
    messages: ChatMessageDto[],
    firstUnreadMessageId: number | null = null
): MessageListItem[] {
    return messages.map((message, index) => {
        const previousMessage = messages[index - 1];

        const dateLabel = formatMessageDate(message.createdAt);
        const previousDateLabel = previousMessage
            ? formatMessageDate(previousMessage.createdAt)
            : null;

        return {
            message,
            dateLabel,
            showDateDivider: !!dateLabel && dateLabel !== previousDateLabel,
            showUnreadDivider:
                firstUnreadMessageId !== null &&
                message.id === firstUnreadMessageId,
        };
    });
}