import type { PublicUserSummary } from "@/entities/user/model/types";

export type ChatParticipant = Omit<PublicUserSummary, 'aboutMe'>;

export type ChatDto = {
    id: number;
    user1Id: number;
    user2Id: number;
    createdAt: string;
    updatedAt: string;
    lastMessage: string;
    unreadCount: number;
    canMessage: boolean;
    participant: ChatParticipant;
};

export type ChatMessageDto = {
    id: number;
    chatId: number;
    senderId: number;
    content: string;
    isRead: boolean;
    createdAt: string;
};

export type SendTypingRequest = {
    typing: boolean;
};

export type ChatTypingEvent = {
    chatId: number;
    senderId: number;
    typing: boolean;
};

type PageSortDto = {
    sorted: boolean;
    unsorted: boolean;
    empty: boolean;
};

type PageableDto = {
    paged: boolean;
    unpaged: boolean;
    offset: number;
    sort: PageSortDto;
    pageSize: number;
    pageNumber: number;
};

export type PageDto<T> = {
    totalElements: number;
    totalPages: number;
    first: boolean;
    last: boolean;
    numberOfElements: number;
    size: number;
    content: T[];
    number: number;
    sort: PageSortDto;
    pageable: PageableDto;
    empty: boolean;
};

export type ChatViewModel = {
    chat: ChatDto;
    participant: ChatParticipant;
};

export type SendMessageRequest = {
    content: string;
};

export type ChatNotificationEvent = {
    chatId: number;
    senderId: number;
    content: string;
}

export type PresenceUpdateEvent = {
    userId: number;
    online: boolean;
};

export type ChatNotification = {
    sender: PublicUserSummary;
    chatId: number;
    content: string;
}

export type NewMessageNotificationParams = {
    sender: PublicUserSummary;
    messageContent: string;
    onClick?: () => void;
}
