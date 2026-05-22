import type { ChatDto, ChatViewModel } from "../model/types";

export function mapChatDtoToChatViewModel(chat: ChatDto): ChatViewModel {
    return { chat };
}

export function getOtherChatUserId(chat: ChatDto, authUserId: number) {
    return chat.user1Id === authUserId ? chat.user2Id : chat.user1Id;
}
