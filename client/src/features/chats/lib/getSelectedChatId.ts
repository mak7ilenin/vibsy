export function getSelectedChatId(chatId?: string) {
    if (!chatId) return null;

    const parsedChatId = Number(chatId);

    return Number.isInteger(parsedChatId) ? parsedChatId : null;
}