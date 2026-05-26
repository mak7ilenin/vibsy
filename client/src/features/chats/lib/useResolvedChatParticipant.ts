import { useChatUserSummary } from "../api/queries";
import { getOtherChatUserId } from "./mappers";
import type { ChatParticipant, ChatViewModel } from "../model/types";

export function useResolvedChatParticipant(
    chat: ChatViewModel | null,
    authUserId: number
): ChatParticipant | null {
    const otherUserId = chat ? getOtherChatUserId(chat.chat, authUserId) : null;
    const existingParticipant = chat?.participant ?? null;

    const userSummaryQuery = useChatUserSummary(
        existingParticipant ? null : otherUserId
    );

    if (!chat || otherUserId === null) {
        return null;
    }

    return (
        existingParticipant ?? {
            id: otherUserId,
            firstName:
                userSummaryQuery.data?.firstName ?? `User #${otherUserId}`,
            location: userSummaryQuery.data?.location ?? "",
            gender: userSummaryQuery.data?.gender ?? "other",
            pictureUrl: userSummaryQuery.data?.pictureUrl ?? "",
            online: userSummaryQuery.data?.online ?? false,
        }
    );
}