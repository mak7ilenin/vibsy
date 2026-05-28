import { ArrowLeftIcon } from "lucide-react";

import ProfileAvatar from "@/entities/profile/ui/ProfileAvatar";
import { Button } from "@/shared/ui/button";

import { getChatDisplayName } from "../lib/getChatDisplayName";
import type { ChatParticipant } from "../model/types";

type ChatHeaderProps = {
    participant: ChatParticipant;
    onBack?: () => void;
};

export default function ChatHeader({ participant, onBack }: ChatHeaderProps) {
    const name = getChatDisplayName(participant);
    const isOnline = !!participant.online;

    return (
        <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-border/70 bg-background/85 px-4 py-3 backdrop-blur">
            {onBack && (
                <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="xl:hidden"
                    aria-label="Back to chats"
                    onClick={onBack}
                >
                    <ArrowLeftIcon className="size-4" />
                </Button>
            )}

            <ProfileAvatar
                src={participant.pictureUrl}
                firstName={name}
                gender={participant.gender}
                online={isOnline}
                size="default"
            />

            <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold">{name}</h2>

                <div className="text-xs text-muted-foreground">
                    {isOnline ? "Online" : "Offline"}
                </div>
            </div>
        </div>
    );
}