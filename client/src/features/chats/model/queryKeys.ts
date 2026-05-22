export const chatQueryKeys = {
    all: ["chats"] as const,
    lists: () => [...chatQueryKeys.all, "list"] as const,
    list: () => [...chatQueryKeys.lists(), "me"] as const,
    detail: (chatId: number) => [...chatQueryKeys.all, "detail", chatId] as const,
    messages: (chatId: number) =>
        [...chatQueryKeys.detail(chatId), "messages"] as const,
    unreadCount: (chatId: number) =>
        [...chatQueryKeys.detail(chatId), "unread-count"] as const,
    userSummary: (userId: number) => ["users", userId, "summary"] as const,
};
