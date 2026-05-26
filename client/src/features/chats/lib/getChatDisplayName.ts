import type { ChatParticipant } from "../model/types";

export function getChatDisplayName(participant: ChatParticipant) {
    return participant.firstName || `User #${participant.id}`;
}