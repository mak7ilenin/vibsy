import type { PublicUserSummary } from "@/entities/user/model/types";

export type ChatDto = {
    id: number;
    user1Id: number;
    user2Id: number;
    createdAt: string;
    updatedAt: string;
};

export type ChatMessageDto = {
    id: number;
    chatId: number;
    senderId: number;
    content: string;
    isRead: boolean;
    createdAt: string;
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

export type ChatParticipant = Pick<
    PublicUserSummary, 'id' | 'firstName' | 'gender' | 'pictureUrl'
> & {
    online?: boolean;
};

export type ChatLastMessage = Pick<
    ChatMessageDto,
    "id" | "senderId" | "content" | "createdAt"
>;

export type ChatViewModel = {
    chat: ChatDto;
    // UI-only enrichment. The real /chats DTO does not return these fields.
    // TODO: Backend fields that would remove client-side enrichment:
    // participant summary, lastMessage, unreadCount, firstUnreadMessageId,
    // and cursor pagination or latest-page-first pagination for chat history.
    participant?: ChatParticipant;
    lastMessage?: ChatLastMessage | null;
    unreadCount?: number;
};

export type SendChatMessagePayload = {
    content: string;
};
