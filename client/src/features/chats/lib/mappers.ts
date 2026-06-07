import type { PublicUserSummary } from "@/entities/user/model/types";

import type { ChatDto, ChatParticipant, ChatViewModel } from "../model/types";

export function mapChatDtoToChatViewModel(chat: ChatDto): ChatViewModel {
    const participant = chat.participant;

    return {
        chat,
        participant: {
            id: participant.id,
            firstName: participant.firstName ?? "",
            pictureUrl: participant.pictureUrl ?? "",
            location: participant.location ?? "",
            gender: participant.gender ?? "other",
            online: !!participant.online,
        },
    };
}

export function mapPublicUserSummaryToChatParticipant(
    user: PublicUserSummary
): ChatParticipant {
    return {
        id: user.id,
        firstName: user.firstName,
        pictureUrl: user.pictureUrl,
        location: user.location,
        gender: user.gender,
        online: user.online,
    };
}

export function getOtherChatUserId(chat: ChatDto, authUserId: number) {
    if (chat.user1Id === authUserId) return chat.user2Id;
    if (chat.user2Id === authUserId) return chat.user1Id;

    throw new Error(`Chat ${chat.id} does not belong to user ${authUserId}.`);
}
