export const chatSocketDestinations = {
    sendMessage: (chatId: number) => `/app/chat/${chatId}/send`,
    chatMessages: (chatId: number) => `/topic/chat/${chatId}`,
    userChats: (userId: number) => `/topic/user/${userId}/chats`,
};