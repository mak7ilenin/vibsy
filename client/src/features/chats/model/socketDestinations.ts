export const chatSocketDestinations = {
    sendMessage: (chatId: number) => `/app/chat/${chatId}/send`,
    chatMessages: (chatId: number) => `/topic/chat/${chatId}`,
    userChats: (userId: number) => `/topic/user/${userId}/chats`,
    sendTyping: (chatId: number) => `/app/chat/${chatId}/typing`,
    chatTyping: (chatId: number) => `/topic/chat/${chatId}/typing`,
    chatNotifications: (userId: number) => `/topic/user/${userId}/notifications`,
    presence: () => "/topic/presence",
};
