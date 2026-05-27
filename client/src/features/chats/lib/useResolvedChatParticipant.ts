import type { ChatParticipant, ChatViewModel } from "../model/types";

export function useResolvedChatParticipant(
    chat: ChatViewModel | null
): ChatParticipant | null {
    // Participant is already resolved in the ChatViewModel from query layer
    // This is a simple accessor, not doing any resolution work
    return chat?.participant ?? null;
}