import { mapPublicUserSummaryToChatParticipant } from "../lib/mappers";
import type {
    ChatDto,
    ChatMessageDto,
    ChatViewModel,
    PageDto,
} from "../model/types";
import type { PublicUserSummary } from "@/entities/user/model/types";

const now = new Date();
const yesterday = new Date(now);
yesterday.setDate(now.getDate() - 1);
const older = new Date(now);
older.setDate(now.getDate() - 12);
const muchOlder = new Date(now);
muchOlder.setDate(now.getDate() - 24);

const iso = (date: Date) => date.toISOString();

export const mockCurrentUserId = 1;

export const mockChatUsers: Record<number, PublicUserSummary> = {
    2: {
        id: 2,
        firstName: "Mira",
        pictureUrl:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
        location: "Tallinn, Estonia",
        aboutMe: "Coffee walks, quiet bookstores, and chaotic cardamom bun opinions.",
        gender: "female",
        online: true,
    },
    3: {
        id: 3,
        firstName: "Jonas",
        pictureUrl:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
        location: "Tartu, Estonia",
        aboutMe: "Gallery wanderer, weekend cyclist, and collector of oddly specific facts.",
        gender: "male",
        online: false,
    },
    4: {
        id: 4,
        firstName: "Kai",
        pictureUrl: "",
        location: "Narva, Estonia",
        aboutMe: "Board games, spicy snacks, and low-pressure plans.",
        gender: "other",
        online: false,
    },
    5: {
        id: 5,
        firstName: "Alexandria",
        pictureUrl:
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
        location: "Riga, Latvia",
        aboutMe: "Long walks, bad puns, good playlists, and overly ambitious weekend plans.",
        gender: "female",
        online: true,
    },
};

const mockChatRows: Omit<ChatDto, "lastMessage" | "unreadCount" | "participant">[] = [
    {
        id: 101,
        user1Id: mockCurrentUserId,
        user2Id: 2,
        createdAt: iso(muchOlder),
        updatedAt: iso(now),
        canMessage: true,
    },
    {
        id: 102,
        user1Id: mockCurrentUserId,
        user2Id: 3,
        createdAt: iso(muchOlder),
        updatedAt: iso(yesterday),
        canMessage: true,
    },
    {
        id: 103,
        user1Id: 4,
        user2Id: mockCurrentUserId,
        createdAt: iso(muchOlder),
        updatedAt: iso(older),
        canMessage: false,
    },
    {
        id: 104,
        user1Id: mockCurrentUserId,
        user2Id: 5,
        createdAt: iso(now),
        updatedAt: iso(now),
        canMessage: true,
    },
];

export const mockMessagesByChatId: Record<number, ChatMessageDto[]> = {
    101: [
        {
            id: 1001,
            chatId: 101,
            senderId: 2,
            content: "Morning. I found that coffee place we talked about.",
            isRead: true,
            createdAt: iso(muchOlder),
        },
        {
            id: 1002,
            chatId: 101,
            senderId: mockCurrentUserId,
            content: "Perfect. Does it have a quiet corner for reading?",
            isRead: true,
            createdAt: iso(muchOlder),
        },
        {
            id: 1003,
            chatId: 101,
            senderId: 2,
            content: "Yes, and apparently their cardamom buns are dangerous in the best possible way.",
            isRead: true,
            createdAt: iso(yesterday),
        },
        {
            id: 1004,
            chatId: 101,
            senderId: mockCurrentUserId,
            content: "That sounds like exactly the kind of risk I support.",
            isRead: true,
            createdAt: iso(yesterday),
        },
        {
            id: 1005,
            chatId: 101,
            senderId: 2,
            content: "I can do Saturday afternoon if you are free.",
            isRead: false,
            createdAt: iso(now),
        },
        {
            id: 1006,
            chatId: 101,
            senderId: 2,
            content: "Also, tiny logistics essay: it is near the tram stop, they have oat milk, and the upstairs tables are usually open after 14:00, so we should have enough room without hovering awkwardly around someone else's laptop.",
            isRead: false,
            createdAt: iso(now),
        },
    ],
    102: [
        {
            id: 2001,
            chatId: 102,
            senderId: 3,
            content: "Yesterday was fun. The gallery had more tiny sea paintings than I expected.",
            isRead: true,
            createdAt: iso(yesterday),
        },
        {
            id: 2002,
            chatId: 102,
            senderId: mockCurrentUserId,
            content: "The smallest one was somehow the most dramatic.",
            isRead: true,
            createdAt: iso(yesterday),
        },
    ],
    103: [
        {
            id: 3001,
            chatId: 103,
            senderId: 4,
            content: "Still up for board games next week?",
            isRead: true,
            createdAt: iso(older),
        },
        {
            id: 3002,
            chatId: 103,
            senderId: mockCurrentUserId,
            content: "Yes. I will bring snacks.",
            isRead: true,
            createdAt: iso(older),
        },
    ],
    104: [],
};

export const mockUnreadCountsByChatId: Record<number, number> = {
    101: 2,
    102: 0,
    103: 0,
    104: 0,
};

function getFallbackChatParticipant(userId: number) {
    return {
        id: userId,
        firstName: `User #${userId}`,
        pictureUrl: "",
        location: "",
        gender: "other" as const,
        online: false,
    };
}

function syncMockChatPreview(chatId: number) {
    const chat = mockChats.find((item) => item.id === chatId);

    if (!chat) return;

    const lastMessage = mockMessagesByChatId[chatId]?.at(-1);

    chat.lastMessage = lastMessage?.content ?? "";
    chat.unreadCount = mockUnreadCountsByChatId[chatId] ?? 0;

    if (lastMessage) {
        chat.updatedAt = lastMessage.createdAt;
    }
}

export const mockChats: ChatDto[] = mockChatRows.map((chat) => {
    const lastMessage = mockMessagesByChatId[chat.id]?.at(-1);
    const otherUserId =
        chat.user1Id === mockCurrentUserId ? chat.user2Id : chat.user1Id;
    const user = mockChatUsers[otherUserId];

    return {
        ...chat,
        lastMessage: lastMessage?.content ?? "",
        unreadCount: mockUnreadCountsByChatId[chat.id] ?? 0,
        updatedAt: lastMessage?.createdAt ?? chat.updatedAt,
        participant: user
            ? mapPublicUserSummaryToChatParticipant(user)
            : getFallbackChatParticipant(otherUserId),
    };
});

export function getMockChatViewModels(_authUserId: number): ChatViewModel[] {
    return mockChats.map((chat) => {
        return {
            chat,
            participant: chat.participant,
        };
    });
}

export function getMockMessagesPage(
    chatId: number,
    page: number,
    size: number
): PageDto<ChatMessageDto> {
    const messages = mockMessagesByChatId[chatId] ?? [];
    const start = page * size;
    const content = messages.slice(start, start + size);
    const totalPages = Math.ceil(messages.length / size);

    return {
        totalElements: messages.length,
        totalPages,
        first: page === 0,
        last: totalPages === 0 || page >= totalPages - 1,
        numberOfElements: content.length,
        size,
        content,
        number: page,
        sort: {
            sorted: true,
            unsorted: false,
            empty: false,
        },
        pageable: {
            paged: true,
            unpaged: false,
            offset: start,
            sort: {
                sorted: true,
                unsorted: false,
                empty: false,
            },
            pageSize: size,
            pageNumber: page,
        },
        empty: content.length === 0,
    };
}

export function getMockUnreadCount(chatId: number) {
    return mockUnreadCountsByChatId[chatId] ?? 0;
}

export function getMockChatUserSummary(userId: number) {
    return mockChatUsers[userId];
}

export function sendMockChatMessage(
    chatId: number,
    senderId: number,
    content: string
): ChatMessageDto {
    const messages = mockMessagesByChatId[chatId] ?? [];
    const message: ChatMessageDto = {
        id: Math.max(0, ...messages.map((item) => item.id)) + 1,
        chatId,
        senderId,
        content,
        isRead: true,
        createdAt: new Date().toISOString(),
    };

    mockMessagesByChatId[chatId] = [...messages, message];
    syncMockChatPreview(chatId);

    return message;
}

export function markMockChatMessagesAsRead(chatId: number, authUserId: number) {
    const messages = mockMessagesByChatId[chatId] ?? [];

    mockMessagesByChatId[chatId] = messages.map((message) =>
        message.senderId !== authUserId
            ? {
                ...message,
                isRead: true,
            }
            : message
    );

    mockUnreadCountsByChatId[chatId] = 0;
    syncMockChatPreview(chatId);
}
