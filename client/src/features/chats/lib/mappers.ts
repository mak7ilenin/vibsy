import type { ChatDto, EnrichedChat } from "../model/types";

export function mapChatDtoToEnrichedChat(chat: ChatDto): EnrichedChat {
    return chat;
}

export function getOtherChatUserId(chat: ChatDto, authUserId: number) {
    return chat.user1Id === authUserId ? chat.user2Id : chat.user1Id;
}
