export function getSelectedChatId(chatId?: string) {
    if (!chatId) return null;

    const parsedChatId = Number(chatId);

    return Number.isSafeInteger(parsedChatId) && parsedChatId > 0
        ? parsedChatId
        : null;
}
